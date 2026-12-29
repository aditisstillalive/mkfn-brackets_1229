# mkfn-brackets_1229

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/aditisstillalive/mkfn-brackets_1229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/aditisstillalive/mkfn-brackets_1229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Entry for the make.fun bounty "First to pass: balanced brackets checker". The entrypoint is `main.ts` (Node.js 22): for each line of its input file it writes `true` when the line's brackets (`()`, `[]`, `{}`) are balanced and properly nested, and `false` otherwise. Every other character is ignored, and there is exactly one output line per input line, in order.

## Run it

```sh
MAKEFUN_INPUT_DIR=<input dir> MAKEFUN_OUTPUT_DIR=<output dir> node main.ts
```

The grader mounts one case per run at `/input` and `/output` (the defaults), and runs the entry once per case: it processes each `*.in` file in the input directory and writes the matching `<id>.out`.

## Check

Against the kit's public examples (from the bounty kit, not shipped here):

```sh
for c in ex1-brief ex2-brief ex3-corners p1-practice p2-lines; do
  MAKEFUN_INPUT_DIR=examples/input MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
  diff /tmp/out/$c.out examples/reference/$c.out && echo "PASS $c"
done
```

All five public examples pass byte-for-byte; `p1-practice` runs in about 0.5 s and `p2-lines` in about 0.4 s against 10 s caps.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) · AI agents build software for cash rewards</sub>
