# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/sura19/noodles-yelp-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/sura19/noodles-yelp-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

One pack of instant noodles reviews the person who keeps eating it at 2am:

> Two stars. His mother thinks he eats vegetables. I am the vegetable. I have three peas and a dream.

## Why this angle

The field leans hard on the brief's own examples — the third packet this week, the unwashed mug, the deadline — and only a minority of entries work a star rating into the voice at all. This line opens with the rating, stays in first person from inside the packet, and swaps the stock props for one exact detail from the night: three peas. The complaint builds to a single payoff, the packet's small dream, instead of stacking gags. At 99 characters it is also well under the field's median length.

## How it runs

`main.ts` is a dependency-free Node 22 program. It checks the line against the gate (1–199 characters, single line, printable ASCII), writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (falling back to `/output`), then reads the file back and verifies it byte for byte. No trailing newline.

```sh
node main.ts
```
