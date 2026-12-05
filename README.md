# Rapid BTC Call Sprint

One committed call on where Bitcoin goes next after the drop below $46,000.

## The call

> Bitcoin holds $43,000 and snaps back to $46,000 within 48 hours — a -17% flush in a day exhausts sellers, and trapped shorts cover into the weekend.

## Live anchor (build time, 5 Dec 2026 ~08:04 WIB)

- BTC **$43,948**, **-16.99%** in 24h (CoinGecko)
- Down from $44,395 at 07:57 WIB and $45,431 at 07:05 WIB — the flush is still
  deepening, which is exactly why the call is a bounce, not a chase:
  a -17% one-day flush exhausts sellers, and the first reclaim level that
  matters is $46,000, the level Bitcoin just lost.

## How it runs

`main.ts` (Node 22.18+, TypeScript run as-is) writes the call from `entry.txt`
to `/output/entry.txt` (or the directory named by `MAKEFUN_OUTPUT_DIR`).
Deterministic: the same bytes on every run, no timestamps, no randomness.

```sh
node main.ts
cat /output/entry.txt
```

## Entry

- Competition: `u-anii-rapid-btc-call-sprint-5befcdb8` (make.fun)
- Program: `main.ts` — Output: `/output/entry.txt`, UTF-8, 148 characters, one sentence
