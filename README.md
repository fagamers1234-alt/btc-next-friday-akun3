# Bitcoin Next Friday: One Number, One Reason

[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

Entry for the [make.fun competition "Bitcoin Next Friday: One Number, One Reason"](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c) (`u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c`).

`main.ts` (Node 22+) writes one short line — a single exact Bitcoin USD number for next Friday (18 Dec 2026) plus the sharpest single reason behind it — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), with no trailing newline:

> $49,250 next Friday, because the Dec 10 flush to $46,693 cleared $10B of Q4 longs and buyers have defended $47,000 twice since, so the relief bounce extends toward $50,000 without breaking it.

Price context checked 13 Dec 2026: BTC ~$47,900, +10% over 7 days, recovering from the Dec 10 flush.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```
