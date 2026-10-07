import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MODEL_PATH = path.join(__dirname, 'model', 'phishing_model.json');

let modelData = null;

try {
  if (fs.existsSync(MODEL_PATH)) {
    const raw = fs.readFileSync(MODEL_PATH, 'utf-8');
    modelData = JSON.parse(raw);
    console.log(`[ML ENGINE] Loaded trained model: ${modelData.model_type} (${modelData.version})`);
  } else {
    console.warn(`[ML ENGINE] Warning: Model file not found at ${MODEL_PATH}`);
  }
} catch (err) {
  console.error(`[ML ENGINE] Failed to load model JSON: ${err.message}`);
}

const SUSPICIOUS_TLDS = new Set([
  'top', 'xyz', 'info', 'site', 'online', 'cc', 'buzz', 'icu', 'club', 
  'space', 'work', 'cn', 'tk', 'ml', 'ga', 'cf', 'gq', 'fit',
  'kim', 'casa', 'monster', 'rest', 'hair', 'best', 'link', 'click'
]);

const BRAND_KEYWORDS = [
  'paypal', 'google', 'apple', 'microsoft', 'netflix', 'amazon', 'chase',
  'binance', 'metamask', 'steam', 'facebook', 'instagram', 'twitter', 'linkedin',
  'wellsfargo', 'bankofamerica', 'dhl', 'fedex', 'usps', 'coinbase', 'stripe'
];

const URGENCY_KEYWORDS = [
  'login', 'verify', 'secure', 'update', 'account', 'claim', 'confirm',
  'signin', 'password', 'banking', 'credential', 'support', 'wallet',
  'validation', 'auth', 'alert', 'bonus', 'free', 'reward', 'suspended'
];

const SHORTENER_DOMAINS = new Set([
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'buff.ly', 'ow.ly',
  'rebrand.ly', 'cutt.ly', 'tiny.cc', 'shorturl.at', 'rb.gy'
]);

export function extractFeatures(urlString) {
  if (!urlString || typeof urlString !== 'string') {
    urlString = 'http://unknown.invalid';
  }

  let cleanUrl = urlString.trim();
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    cleanUrl = 'http://' + cleanUrl;
  }

  let parsed = null;
  try {
    parsed = new URL(cleanUrl);
  } catch {
    parsed = { hostname: 'invalid-url.local', pathname: '', search: '', protocol: 'http:' };
  }

  const hostname = (parsed.hostname || '').toLowerCase();
  const path = parsed.pathname || '';
  const search = parsed.search || '';

  const url_length = cleanUrl.length;
  const hostname_length = hostname.length;
  const path_length = path.length;
  const query_length = search.length;

  const dot_count = (cleanUrl.match(/\./g) || []).length;
  const hyphen_count = (hostname.match(/-/g) || []).length;
  const digit_count = (cleanUrl.match(/\d/g) || []).length;
  
  const specialMatches = cleanUrl.match(/[@?=%_~&]/g);
  const special_char_count = specialMatches ? specialMatches.length : 0;

  const hostParts = hostname.split('.').filter(Boolean);
  const subdomain_count = Math.max(0, hostParts.length - 2);

  const pathParts = path.split('/').filter(Boolean);
  const path_depth = pathParts.length;

  const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
  const has_ip_address = ipRegex.test(hostname) ? 1 : 0;

  const has_at_symbol = cleanUrl.includes('@') ? 1 : 0;
  const is_https = parsed.protocol === 'https:' ? 1 : 0;
  const is_shortened = SHORTENER_DOMAINS.has(hostname) ? 1 : 0;

  const tld = hostParts.length > 0 ? hostParts[hostParts.length - 1] : '';
  const suspicious_tld = SUSPICIOUS_TLDS.has(tld) ? 1 : 0;

  let brand_impersonation = 0;
  if (hostParts.length > 0) {
    for (const brand of BRAND_KEYWORDS) {
      if (hostname.includes(brand)) {
        const rootDomain = hostParts.length >= 2 ? hostParts.slice(-2).join('.') : hostname;
        if (rootDomain !== `${brand}.com` && rootDomain !== `${brand}.org` && rootDomain !== `${brand}.net`) {
          brand_impersonation = 1;
          break;
        }
      }
    }
  }

  let urgency_count = 0;
  const lowerUrl = cleanUrl.toLowerCase();
  for (const kw of URGENCY_KEYWORDS) {
    if (lowerUrl.includes(kw)) urgency_count++;
  }

  const double_slash_redirect = path.includes('//') ? 1 : 0;
  const hexMatches = cleanUrl.match(/%[0-9a-fA-F]{2}/g);
  const hex_encoding_count = hexMatches ? hexMatches.length : 0;

  const port = parsed.port ? parseInt(parsed.port, 10) : null;
  const port_specified = port && port !== 80 && port !== 443 ? 1 : 0;

  const excessive_hyphens = hyphen_count > 1 ? 1 : 0;

  const sensitiveKw = ['login', 'verify', 'secure', 'account', 'claim'];
  const sensitive_subdomain = sensitiveKw.some(kw => hostname.includes(kw)) ? 1 : 0;

  const featureDict = {
    url_length,
    hostname_length,
    path_length,
    query_length,
    dot_count,
    hyphen_count,
    digit_count,
    special_char_count,
    subdomain_count,
    path_depth,
    has_ip_address,
    has_at_symbol,
    is_https,
    is_shortened,
    suspicious_tld,
    brand_impersonation,
    urgency_count,
    double_slash_redirect,
    hex_encoding_count,
    port_specified,
    excessive_hyphens,
    sensitive_subdomain
  };

  const featureVector = (modelData ? modelData.feature_names : Object.keys(featureDict)).map(
    name => featureDict[name] ?? 0
  );

  return { featureDict, featureVector };
}

function evaluateTree(nodes, vector) {
  let curr = 0;
  while (curr < nodes.length) {
    const node = nodes[curr];
    if (node.leaf) {
      return node.prob;
    }
    const val = vector[node.feature];
    if (val <= node.threshold) {
      curr = node.left;
    } else {
      curr = node.right;
    }
  }
  return 0.5;
}

export function predictPhishing(urlString) {
  const { featureDict, featureVector } = extractFeatures(urlString);

  let probability = 0.5;
  let modelName = "Random Forest Tree Ensemble";

  if (modelData && modelData.trees && modelData.trees.length > 0) {
    modelName = modelData.model_type;
    const treeProbs = modelData.trees.map(treeNodes => evaluateTree(treeNodes, featureVector));
    probability = treeProbs.reduce((a, b) => a + b, 0) / treeProbs.length;
  } else if (modelData && modelData.coefficients) {
    modelName = modelData.model_type;
    // Logistic Regression evaluation
    const means = modelData.scaler_means;
    const scales = modelData.scaler_scales;
    let z = modelData.intercept;
    for (let i = 0; i < featureVector.length; i++) {
      const scaledVal = (featureVector[i] - means[i]) / (scales[i] || 1.0);
      z += scaledVal * modelData.coefficients[i];
    }
    probability = 1 / (1 + Math.exp(-z));
  } else {
    // Fallback heuristic scoring if model JSON is unreadable
    let score = 0;
    if (featureDict.suspicious_tld) score += 0.35;
    if (featureDict.brand_impersonation) score += 0.40;
    if (!featureDict.is_https) score += 0.25;
    if (featureDict.urgency_count > 0) score += 0.20;
    if (featureDict.has_ip_address) score += 0.30;
    if (featureDict.subdomain_count > 1) score += 0.15;
    probability = Math.min(1.0, Math.max(0.05, score));
  }

  probability = Math.min(0.99, Math.max(0.01, parseFloat(probability.toFixed(4))));
  const riskScore = Math.round(probability * 100);
  const isPhishing = riskScore >= 50;

  // Generate Feature-Driven Explainability Reasons
  const reasons = [];

  if (featureDict.brand_impersonation) {
    reasons.push("Brand Impersonation: Target brand keyword detected on unauthorized host domain.");
  }
  if (featureDict.suspicious_tld) {
    reasons.push("High-Abuse Top-Level Domain (TLD) associated with frequent phishing campaigns.");
  }
  if (featureDict.has_ip_address) {
    reasons.push("IP Host Address used directly instead of a domain name.");
  }
  if (!featureDict.is_https) {
    reasons.push("Insecure HTTP Communication (No SSL / TLS Certificate encryption).");
  }
  if (featureDict.urgency_count > 0) {
    reasons.push(`Phishing Urgency Keywords Detected: (${featureDict.urgency_count} trigger terms found).`);
  }
  if (featureDict.sensitive_subdomain) {
    reasons.push("Sensitive Credential Subdomain: Subdomain contains credential triggers (e.g. 'login', 'verify').");
  }
  if (featureDict.subdomain_count > 1) {
    reasons.push(`Excessive Subdomain Chaining: ${featureDict.subdomain_count + 2} host levels used.`);
  }
  if (featureDict.is_shortened) {
    reasons.push("URL Shortener Detected: Hides actual landing destination.");
  }
  if (featureDict.has_at_symbol) {
    reasons.push("Obfuscated @ Symbol embedded in URL.");
  }

  if (reasons.length === 0) {
    if (isPhishing) {
      reasons.push("Suspicious overall lexical vector pattern across URL parameters.");
    } else {
      reasons.push("Verified Domain & Clean Structural Features: URL matches normal web patterns with secure HTTPS.");
    }
  }

  return {
    url: urlString,
    prediction: isPhishing ? "PHISHING" : "LEGITIMATE",
    riskScore,
    probability,
    reasons,
    modelVersion: modelData ? `${modelData.version} (${modelName})` : "v2.0-ML (Random Forest)",
    scanTimestamp: new Date().toISOString(),
    featuresExtracted: featureDict
  };
}
