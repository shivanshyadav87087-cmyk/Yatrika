import re
import urllib.parse

# Known high-risk / suspicious TLDs frequently abused in phishing campaigns
SUSPICIOUS_TLDS = {
    'top', 'xyz', 'info', 'site', 'online', 'cc', 'buzz', 'icu', 'club', 
    'space', 'work', 'cn', 'tk', 'ml', 'ga', 'cf', 'gq', 'fit',
    'kim', 'casa', 'monster', 'rest', 'hair', 'best', 'link', 'click'
}

# Targeted brand keywords commonly impersonated in phishing
BRAND_KEYWORDS = [
    'paypal', 'google', 'apple', 'microsoft', 'netflix', 'amazon', 'chase',
    'binance', 'metamask', 'steam', 'facebook', 'instagram', 'twitter', 'linkedin',
    'wellsfargo', 'bankofamerica', 'dhl', 'fedex', 'usps', 'coinbase', 'stripe'
]

# Urgency and phishing trigger terms
URGENCY_KEYWORDS = [
    'login', 'verify', 'secure', 'update', 'account', 'claim', 'confirm',
    'signin', 'password', 'banking', 'credential', 'support', 'wallet',
    'validation', 'auth', 'alert', 'bonus', 'free', 'reward', 'suspended'
]

# Known URL shortener domains
SHORTENER_DOMAINS = {
    'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'buff.ly', 'ow.ly',
    'rebrand.ly', 'cutt.ly', 'tiny.cc', 'shorturl.at', 'rb.gy'
}

def extract_features(url_string):
    """
    Extracts 22 lexical, structural, and reputational features from a given URL string.
    Returns a dictionary of numerical feature values.
    """
    if not isinstance(url_string, str) or not url_string.strip():
        url_string = "http://unknown.invalid"

    url_clean = url_string.strip()
    if not (url_clean.startswith('http://') or url_clean.startswith('https://')):
        url_clean = 'http://' + url_clean

    try:
        parsed = urllib.parse.urlparse(url_clean)
    except Exception:
        parsed = urllib.parse.urlparse("http://invalid-url.local")

    hostname = parsed.hostname.lower() if parsed.hostname else ""
    path = parsed.path if parsed.path else ""
    query = parsed.query if parsed.query else ""

    # Feature 1: Total URL length
    url_length = len(url_clean)
    
    # Feature 2: Hostname length
    hostname_length = len(hostname)
    
    # Feature 3: Path length
    path_length = len(path)
    
    # Feature 4: Query length
    query_length = len(query)

    # Feature 5: Dot count in total URL
    dot_count = url_clean.count('.')

    # Feature 6: Hyphen count in hostname
    hyphen_count = hostname.count('-')

    # Feature 7: Digit count in total URL
    digit_count = sum(c.isdigit() for c in url_clean)

    # Feature 8: Special character count (@, ?, =, %, _, ~, &)
    special_char_count = sum(url_clean.count(c) for c in ['@', '?', '=', '%', '_', '~', '&'])

    # Feature 9: Subdomain count (excluding TLD and main domain)
    host_parts = [p for p in hostname.split('.') if p]
    subdomain_count = max(0, len(host_parts) - 2)

    # Feature 10: Path depth (number of directories)
    path_depth = len([p for p in path.split('/') if p])

    # Feature 11: Has IP address as host
    ip_pattern = r'^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$'
    has_ip_address = 1 if re.match(ip_pattern, hostname) else 0

    # Feature 12: Has @ symbol in URL
    has_at_symbol = 1 if '@' in url_clean else 0

    # Feature 13: Protocol is HTTPS
    is_https = 1 if parsed.scheme == 'https' else 0

    # Feature 14: URL Shortener detected
    is_shortened = 1 if hostname in SHORTENER_DOMAINS else 0

    # Feature 15: Suspicious TLD detected
    tld = host_parts[-1] if len(host_parts) > 0 else ""
    suspicious_tld = 1 if tld in SUSPICIOUS_TLDS else 0

    # Feature 16: Brand keyword in subdomain/domain (impersonation risk)
    brand_matched = 0
    if len(host_parts) > 0:
        for brand in BRAND_KEYWORDS:
            if brand in hostname:
                root_domain = ".".join(host_parts[-2:]) if len(host_parts) >= 2 else hostname
                if root_domain != f"{brand}.com" and root_domain != f"{brand}.org" and root_domain != f"{brand}.net":
                    brand_matched = 1
                    break

    # Feature 17: Urgency / trigger keyword count
    urgency_count = sum(1 for kw in URGENCY_KEYWORDS if kw in url_clean.lower())

    # Feature 18: Double slash redirect in path
    double_slash_redirect = 1 if '//' in path else 0

    # Feature 19: Hex encoding count (%20, %3D, etc.)
    hex_encoding_count = len(re.findall(r'%[0-9a-fA-F]{2}', url_clean))

    # Feature 20: Non-standard port specified
    port_specified = 1 if parsed.port and parsed.port not in (80, 443) else 0

    # Feature 21: Excessive hyphens in domain (> 1)
    excessive_hyphens = 1 if hyphen_count > 1 else 0

    # Feature 22: Hostname contains sensitive triggers
    sensitive_subdomain = 1 if any(kw in hostname for kw in ['login', 'verify', 'secure', 'account', 'claim']) else 0

    return {
        'url_length': url_length,
        'hostname_length': hostname_length,
        'path_length': path_length,
        'query_length': query_length,
        'dot_count': dot_count,
        'hyphen_count': hyphen_count,
        'digit_count': digit_count,
        'special_char_count': special_char_count,
        'subdomain_count': subdomain_count,
        'path_depth': path_depth,
        'has_ip_address': has_ip_address,
        'has_at_symbol': has_at_symbol,
        'is_https': is_https,
        'is_shortened': is_shortened,
        'suspicious_tld': suspicious_tld,
        'brand_impersonation': brand_matched,
        'urgency_count': urgency_count,
        'double_slash_redirect': double_slash_redirect,
        'hex_encoding_count': hex_encoding_count,
        'port_specified': port_specified,
        'excessive_hyphens': excessive_hyphens,
        'sensitive_subdomain': sensitive_subdomain
    }

FEATURE_NAMES = [
    'url_length', 'hostname_length', 'path_length', 'query_length',
    'dot_count', 'hyphen_count', 'digit_count', 'special_char_count',
    'subdomain_count', 'path_depth', 'has_ip_address', 'has_at_symbol',
    'is_https', 'is_shortened', 'suspicious_tld', 'brand_impersonation',
    'urgency_count', 'double_slash_redirect', 'hex_encoding_count',
    'port_specified', 'excessive_hyphens', 'sensitive_subdomain'
]
