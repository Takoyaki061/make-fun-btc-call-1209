// BTC Tomorrow: Sharpest Price Call Wins — entry for 9 Dec 2026.
//
// Call picked by critique from 5 DeepSeek-generated candidates against the
// kit's judge criteria (direction + exact target + named 24h catalyst +
// exact invalidation, one coherent thesis, no hedge):
//   1. Long $49,400, dovish FOMC 25bp cut extends the V-bounce — PICKED.
//      Named event tomorrow (FOMC decision), stated mechanism, target above
//      today's high ($48,767) so it is a genuine tomorrow move, invalidation
//      just below today's low ($45,868).
//   2. Short $44,600, hawkish FOMC hold — coherent but the less likely FOMC
//      path; invalidation sits near today's high.
//   3. Long $51,000, quantum-plan inflows — catalyst already announced,
//      vague inflow mechanism, +8% in a day implausible after an +18% bounce.
//   4. Short $43,200, sell-the-news — generic catalyst, -8% target extreme.
//   5. Long $48,150, FOMC short squeeze — target already below today's
//      intraday high $48,767, so barely a call at all.
//
// Basis (8 Dec 2026 ~10:15 WIB, CoinGlass/Finnhub/CoinGecko): BTC ~$47,100.
// Dec 5 low $40,833, Dec 6 close $46,429, Dec 7 close ~$47,200, Dec 8 range
// $45,868-$48,767. V-bounce +18% off Saturday's low into the FOMC decision,
// which lands tomorrow, 9 Dec.
//
// Writes the call to /output/entry.txt (1-400 chars, one sentence).

import { mkdirSync, writeFileSync } from "node:fs";

// REVISION (after first local grade: 4 passed, 0 repo-side failures):
// sharpened the call in a second write — "runs to" replaces "pushes to"
// (a committed move, not a drift), and "by the close" pins the target to
// tomorrow's close instead of any time tomorrow, so the price path is exact.

const CALL =
  "Tomorrow BTC runs to $49,400 by the close as a dovish FOMC 25bp cut extends the V-bounce off the $40,800 low, invalidated by any break below $45,800.";

const OUT = "/output/entry.txt";

if (CALL.length < 1 || CALL.length > 400) {
  throw new Error(`call must be 1-400 chars, got ${CALL.length}`);
}
if (CALL.trim().length === 0) {
  throw new Error("call must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, CALL, "utf8");
console.log(`wrote ${CALL.length} chars to ${OUT}`);
console.log(CALL);
