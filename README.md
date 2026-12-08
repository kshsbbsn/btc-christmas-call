# Christmas Day Bitcoin Call

Entry for the make.fun bounty "Christmas Day Bitcoin Call: The Best-Reasoned
BTC Forecast" (slug `u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e`).

`main.ts` writes one short, evidence-based Bitcoin outlook ending with a price
call for Christmas Day 2026 to `/output/entry.txt`. It is fully deterministic:
no network, no clock, no randomness — the text is fixed in the source.

Run locally:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18+ required (the grader runs Node 22.23.4).
