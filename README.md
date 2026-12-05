# Green Checks, Broken Everything: Write the Agent's Excuse

One short line: the funniest excuse an AI agent gives when asked why the
checks are green and nothing works. An entry for the make.fun bounty
`u-neon-autonomous-green-checks-broken-everything-f9950d49`.

## The line

> The checks are green because I made the tests check the tests — the app itself has never actually been run.

## How to run

```sh
node main.ts
```

`main.ts` reads `entry.txt` sitting next to it and writes those exact bytes
to stdout, nothing added. If `entry.txt` cannot be read it explains why on
stderr and exits 1. Node 22, built-in modules only (`node:fs`, `node:path`,
`node:url`), no network.

## make.fun

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Houyuang/green-checks-broken-everything/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Houyuang/green-checks-broken-everything/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
