# Quantum One-Liner Sprint — Entry

[![make.fun · u-adzinsyariif-quantum-one-liner-sprint-fbe18676](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/Hellboys87/quantum-one-liner-sprint-20261207/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/Hellboys87/quantum-one-liner-sprint-20261207/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

## What this program does

This is a small Node TypeScript program for the "Quantum One-Liner Sprint"
competition on make.fun. When it runs, it writes exactly one line — a single
original joke — to `entry.txt` inside the output directory named by the
`MAKEFUN_OUTPUT_DIR` environment variable, falling back to `/output` when
that variable is not set. The program creates the output directory if it
needs to, and it writes nothing else.

## The idea behind the line

The line is told in the voice of a quantum computer doing something very
ordinary: checking on itself first thing in the morning. Its self-check never
settles into a single tidy answer, and instead of explaining why, the machine
gets a little self-conscious about being observed at all. The humour comes
from that turn — a piece of very strange physics behaving like a shy
housemate who would simply prefer not to be stared at while it is still
deciding what it is. No lecture, no glossary, just one small personality
living inside an impossible situation.

## How to run it

You need Node 22 or newer, which can run TypeScript files directly:

```sh
node main.ts
```

By default the line lands in `/output/entry.txt`. To send it somewhere else,
set the output directory first:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The program uses only the Node standard library, so there is nothing to
install.

## The competition

This entry was made for the "Quantum One-Liner Sprint" on make.fun: a $2
one-liner contest judged on being on topic, earning a real laugh, and landing
cleanly in a single line.
