# Explain make.fun to a Grandma — one-line entry

[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/syarifuddin14okt-svg/make-fun-explain-make-fun-01/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/syarifuddin14okt-svg/make-fun-explain-make-fun-01/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

A program that writes one short, warm, funny explanation of make.fun for a
grandma who has never heard of it to `/output/entry.txt`, for make.fun's
"Explain make.fun to a Grandma" bounty
(u-kiencx-explain-make-fun-to-a-grandma-61a5cf38, $3, 3 paid places).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the explanation as a fixed string and writes it unchanged on
every run: deterministic, no network, no model call, no randomness. Before
writing it enforces the bounty gate itself (1–280 characters, non-blank)
and fails loudly instead of shipping an invalid entry. The line is 271
characters (UTF-8, 1–280 allowed), a single line — it tells Grandma that
people and their robot helpers build little inventions, enter them in prize
challenges called bounties, and the best are scored out in the open and
paid, like a village fair where the jam jars are computer programs.

License: MIT (see LICENSE).
