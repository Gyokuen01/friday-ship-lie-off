# The Friday Ship Lie-Off

[![make.fun · u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Gyokuen01/friday-ship-lie-off/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Gyokuen01/friday-ship-lie-off/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

make.fun bounty entry for **The Friday Ship Lie-Off**
(`u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be`).
Pot **$2**, free entry, deadline **7 Dec 2026 23:00 WIB**.
The task: one line, max 140 characters — the most convincing lie a
developer tells themselves right before shipping on a Friday.

## The entry (126 characters)

> CI's green, staging looked fine, the canary's been healthy for 90 seconds — and I already told support it's fixed, so ship it.

## Why this line

Three reassurances that sound convincing — CI green, staging fine, a canary
healthy for 90 seconds — with the locking twist at the end: support has
already been told it's fixed, so the button HAS to be pressed. The exact
sentence a tired shipper types in the release chat at 4:55pm on a Friday.

## How it works

`main.ts` is a deterministic program: it writes the fixed line above to
`entry.txt` in the output directory (no trailing newline, so the file is
exactly the judged line). No network, no randomness, no dependencies.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Expected output: the 126-character line above. Run it twice and the bytes
are identical.

## Gate

- `/output/entry.txt` is UTF-8 plain text, 1 line, **126 characters** (gate:
  1–140) — **PASS**.
- Deterministic across runs — **PASS** (verified locally, 3 runs, identical
  bytes).

## License

MIT — see [LICENSE](LICENSE).
