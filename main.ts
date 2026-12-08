// Christmas Day Bitcoin Call — entry program.
// Writes one short, evidence-based BTC outlook ending with a price call
// for Christmas Day 2026 to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: no network, no clock, no randomness — the text is fixed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Bitcoin trades near $47,000 on 8 December, down from ~$75,000 a month ago",
  "after its worst week since May 2021 (-22.6%). The trigger was cryptography,",
  "not macro: US agencies' 2 December post-quantum guidance set off $7bn of",
  "liquidations and $1.8bn of ETF outflows that week, after $6.2bn in",
  "November. Fear & Greed: 6. Three drivers decide Christmas Day: the Fed's",
  "8-9 Dec meeting (a hike is priced in; a dovish surprise is the upside",
  "trigger), whether ETF outflows keep slowing after 2 December's inflow, and",
  "whether the quantum narrative fades - a multi-year problem, not a",
  "break. The crash cleared leverage; ETF demand has not turned. Call: $52,000",
  "on Christmas Day 2026, range $44,000-$58,000, confidence 55%. Wrong if: the",
  "Fed hikes and signals more, or outflows resume above $500m a day.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${Buffer.byteLength(ENTRY + "\n", "utf8")} bytes)`);
