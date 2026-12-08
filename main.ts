import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Bitcoin trades near $47,000 on 8 December after a 22.6% crash to $46,429, bottoming at $40,833 on 5 December, its worst week since May 2021, after US agencies urged post-quantum cryptography on 2 December, with $7B liquidated in two days and $1.8B of spot ETF outflows that week, after a record $6.2B in November. Price is below the $51,833 realised price and near the $47,800 long-term-holder cost basis, while futures open interest hit a one-year high of 803,000 BTC, so leverage, not spot demand, drives the tape. The Fed meets 8-9 December with a 25bp hike priced at 90%, so liquidity stays tight into Christmas. Call: $44,000 on Christmas Day, range $38,000-$50,000, confidence 55%. Wrong if three straight days of ETF inflows, open interest falling while price holds, or a reclaim of $51,833.";
const MIN_LENGTH = 1;
const MAX_LENGTH = 800;

if (LINE.trim().length === 0) {
  console.error("entry is blank");
  process.exit(1);
}
if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  console.error(
    `entry length ${LINE.length} is outside the gate ${MIN_LENGTH}-${MAX_LENGTH}`,
  );
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry must be exactly one line");
  process.exit(1);
}

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
