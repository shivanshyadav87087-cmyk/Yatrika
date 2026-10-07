import { predictPhishing } from './ml_engine.js';

function runTests() {
  console.log("==========================================================");
  console.log("   AUTOMATED ML INFERENCE & EXPLAINABILITY ENGINE TESTS   ");
  console.log("==========================================================");

  const testCases = [
    {
      url: "https://google.com",
      expectedPrediction: "LEGITIMATE",
      label: "Official Google Domain"
    },
    {
      url: "https://github.com/features/actions",
      expectedPrediction: "LEGITIMATE",
      label: "Official GitHub Subpage"
    },
    {
      url: "http://paypal-security-update.login-verify.top/signin",
      expectedPrediction: "PHISHING",
      label: "Fake PayPal Phishing Site"
    },
    {
      url: "https://accounts-google-verify.password-claim.xyz/login",
      expectedPrediction: "PHISHING",
      label: "Google Account Reset Scam"
    },
    {
      url: "http://192.168.1.105/paypal/signin.html",
      expectedPrediction: "PHISHING",
      label: "Raw IP Host Phishing Attack"
    },
    {
      url: "http://metamask-claim-free-eth-rewards.info/auth",
      expectedPrediction: "PHISHING",
      label: "Crypto Wallet Drainer Scam"
    }
  ];

  let passed = 0;
  let total = testCases.length;

  for (const tc of testCases) {
    const res = predictPhishing(tc.url);
    const isCorrect = res.prediction === tc.expectedPrediction;
    if (isCorrect) passed++;

    const statusSymbol = isCorrect ? "[PASS]" : "[FAIL]";
    console.log(`\n${statusSymbol} Test: ${tc.label}`);
    console.log(`  URL:         ${tc.url}`);
    console.log(`  Prediction:  ${res.prediction} (Expected: ${tc.expectedPrediction})`);
    console.log(`  Risk Score:  ${res.riskScore}/100 | Probability: ${res.probability}`);
    console.log(`  Model Ver:   ${res.modelVersion}`);
    console.log(`  Reasons:     ${res.reasons.join(" | ")}`);
  }

  console.log("\n----------------------------------------------------------");
  console.log(`TEST SUMMARY: ${passed}/${total} test cases passed (${Math.round((passed/total)*100)}%).`);
  console.log("----------------------------------------------------------");

  if (passed !== total) {
    process.exit(1);
  }
}

runTests();
