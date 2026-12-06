import { mkdirSync, writeFileSync } from "node:fs";

// FINAL: midpoint call capped by the named $45,059 short-liquidation
// cluster above price on Binance (6 December heatmap read).
const entry =
  "$43,385 — Binance BTC/USDT closes 7 December at the midpoint between the 5 December low $40,832.87 and high $45,937.50, where the bounce from that low stalls beneath the $45,059 short-liquidation cluster.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
