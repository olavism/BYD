// ============================================================================
//  secret-algorithm.js  —  how your server produces the codes
// ----------------------------------------------------------------------------
//  Two modes. Pick one by setting MODE below.
//
//    "proxy" (default)  -> returns the REAL codes by forwarding to the original
//                          live API. Works today. Depends on their server.
//
//    "local"            -> returns codes computed by YOUR own code (the
//                          localAlgorithm function). Fully independent, but the
//                          codes only match BYD if you put the REAL algorithm
//                          in localAlgorithm(). The placeholder here does NOT
//                          produce real codes.
//
//  Contract: async generateSecret(imei) -> Promise<string[]>
//            invalid input -> []   (original returns [] for non-6-digit input)
// ============================================================================

const MODE = "proxy"; // "proxy" | "local"
const UPSTREAM = "https://api.goodview-moving.com/api/gen-secret";

async function generateSecret(imei) {
  if (!/^\d{6}$/.test(imei)) return [];

  if (MODE === "proxy") {
    try {
      const r = await fetch(`${UPSTREAM}/${encodeURIComponent(imei)}`);
      const data = await r.json();
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("upstream error:", err.message);
      return [];
    }
  }

  return localAlgorithm(imei);
}

// --- MODE "local": your own algorithm. Placeholder = NOT real codes. ---------
function localAlgorithm(imei) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const seed = Number(imei);
  const codes = [];
  for (let n = 0; n < 5; n++) {
    let x = (seed * 2654435761 + n * 40503) >>> 0;
    let code = "";
    for (let i = 0; i < 6; i++) {
      x = (x * 1103515245 + 12345) >>> 0;
      code += alphabet[x % alphabet.length];
    }
    codes.push(code);
  }
  return codes;
}

module.exports = { generateSecret };
