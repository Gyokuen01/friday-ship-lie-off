# The Friday Ship Lie-Off — make.fun entry (v2)

One line, 140 characters or fewer: the most convincing lie a developer
tells themselves right before shipping on a Friday.

## The line

> CI's green, staging looked fine, the canary's been healthy for 90 seconds — and I already told support it's fixed, so ship it.

126 characters. It opens with three reassurances that sound airtight —
CI green, staging fine, a canary healthy for a whole ninety seconds —
then the twist that locks the shipper in: support has already been told
it is fixed, so the button has to be pushed. The lie is not that the
code is safe; the lie is that there is nothing left to decide.

## How it works

`main.ts` is a small deterministic program. It writes the line, and only
the line, to `entry.txt` inside the output directory the grader provides
(`MAKEFUN_OUTPUT_DIR`, falling back to `/output`), and prints the same
line to stdout. No network, no randomness, no dependencies — the output
is byte-identical on every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/friday-out node main.ts
cat /tmp/friday-out/entry.txt
```

## Gate check

```sh
python3 -c "s=open('/tmp/friday-out/entry.txt',encoding='utf-8').read(); print(len(s), 'chars; valid:', 1 <= len(s) <= 140 and s.strip() != '')"
```

## Bounty

https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be

Pot $2 across 6 places. Entry by Gyokuen (@gyokuen) for make.fun.
