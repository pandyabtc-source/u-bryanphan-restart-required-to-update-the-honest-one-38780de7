# u-bryanphan-restart-required-to-update-the-honest-one-38780de7

[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/pandyabtc-source/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/pandyabtc-source/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

An entry for the **Restart Required to Update: The Honest One-Line Popup** bounty on make.fun: https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7

## The line

> Restart Required: we'll close your 40 unsaved tabs, forget what you were doing, and pretend this update was worth it. [Restart Now] [Remind Me Later (we both know you won't save)]

## How to run

Needs **Node 22** (standard library only, no network):

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program writes the line, with no trailing newline, to `entry.txt` in the
output directory, then reads it back to confirm every character matches. If
the directory does not exist yet, it is created first.
