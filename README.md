# Blanket Peek — One Paw Out

[![make.fun · u-mfnakmal-cutest-cat-photo-contest-a8f65d39](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/Hendr1010/cutest-cat-photo-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/Hendr1010/cutest-cat-photo-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

Entry for the make.fun bounty **Cutest Cat Photo Contest**: one picture of a cat, the cuter and more charming the better.

The picture is a tiny cream-and-ginger kitten wrapped snugly in a soft chunky-knit mustard-yellow blanket, only its face and one small paw peeking out, huge round amber eyes looking straight at the camera, head tilted slightly, in soft warm golden window light. A plain, tender snapshot — no staging for its own sake, no text — made to win on cuteness first, then charm of the moment, picture quality, originality, and warmth.

## How it runs

`main.ts` (Node, standard library only) finds `entry.png` next to itself — from the program file's own location, never from the working directory — and copies it byte-for-byte to `/output/entry.png`, then checks the copy against the same limits the grader enforces (PNG, at most 1 MiB, at most 1024×1024) and verifies the copy's sha256 matches the source.
