# Rename the Planet — Venus, The Ex Who Won't Move On

[![make.fun bounty](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)
[![rank](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/adzinsyariif/rename-planet-2054/rank.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)
[![reward](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/adzinsyariif/rename-planet-2054/reward.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)

Entry for the make.fun bounty
[Rename the Planet](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369):
one funny new name for a planet in our solar system, plus the why, in a
single line under 200 characters.

## The entry

> Venus is now The Ex Who Won't Move On: it spins backwards so slowly that its day outlasts its year — it's still replaying yesterday.

Why Venus: it is the planet that spins backwards (retrograde), and it spins
so slowly that one Venus day lasts longer than one Venus year. No other
planet can claim that, so the name could not fit anywhere else. The
rejected alternatives and the reasoning behind the pick are in
`candidates.txt`.

## Run

Node 22 or later, no dependencies:

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the one-line entry to `/output/entry.txt` (132 characters,
UTF-8, single line).

## Files

- `main.ts` — the entry program; writes `/output/entry.txt`.
- `candidates.txt` — the candidate lines considered and why this one won.
- `LICENSE` — MIT.
