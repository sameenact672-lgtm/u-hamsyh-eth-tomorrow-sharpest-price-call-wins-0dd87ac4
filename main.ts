import { mkdirSync, writeFileSync } from "node:fs";

const ethTomorrowCall =
  "ETH falls tomorrow toward $1,365 as hot CPI revives rate-cut doubts after the FOMC, with the call invalidated by a reclaim above $1,468.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ethTomorrowCall);
console.log(ethTomorrowCall);
