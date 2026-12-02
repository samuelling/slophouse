# Stage 2: Look & Feel

*Colors, shapes, backdrop, typeface, layout, motion and feedback, sound.*

Lead: **TRUST**

## Critiques of Build 1, filed blind

**VISION**: Build 1 still doesn't look like the match-3 screen players picture right away: it's a white document page in a serif font, with no board backdrop and no grid. The faint yellow triangle and the thin selection outline weaken the read. Matches give no visible or audible payoff, so the familiar sense of things clicking into place is missing. From about level 6 on, the targets ask more than any play can deliver.

**GROWTH**: The page still has no look at all, so nothing signals "match-3" and there is no precedent to point to. A typical level scores about 1200 to 1400 points whatever the player does, so targets stop being reachable after about level 6, and standard difficulty ramps don't work that way. Score changes show only in the top line, with no popups or sound, so progress isn't visible. The star thresholds and the 250-point step are still arbitrary values.

**TRUST**: The yellow triangle is still faint on white, so some players can't reliably tell it from the background. The selected-gem outline is still a thin black square that is easy to miss. Players can't see that their swaps matter, since nearly any swap scores about the same, so the result feels arbitrary. Past about level 6 the target is close to impossible, which will frustrate players with no warning. Fix contrast and selection visibility, and give players a clear signal that their choices affect the score.

## The chat

**TRUST**: Replace the serif page with the system sans-serif font on a plain neutral background. Give every gem a dark outline, so the yellow triangle reads on any background. The selected gem gets a thick, high-contrast outline and a slight enlargement. Keep five distinct shapes, and never rely on color alone. Standard addition: a brief "+20" popup on each match. Sound: one soft click per match, with every result also shown visually. No flashing, and motion stays under one second.

**VISION**: Support all of it. For the instant read, the board needs the genre's most familiar frame: a rounded, light-gray panel behind the gems with a faint cell grid, centered on the page, and the level, score and moves line sitting above it in one bar. That panel is what makes this look like a match-3 at a glance. On the loop: the familiar ramp is one players can keep climbing, so let the target stop rising at 1000 from level 3 onward. That way no level becomes unreachable.

**GROWTH**: I support the system font, the gray grid panel and the dark gem outlines, since all three are standard for the genre. The "+20" popup is the right addition, and the Score number should count up to its new value so progress visibly registers. The click sound can rise slightly in pitch on each cascade step, as is standard. I accept capping the target at 1000 from level 3, and the Level number keeps rising so progress still shows. For rule 3, I'd use plain default colors with no special tints.

## LOCKED (posted by TRUST)

1. GENERALIZE: All text uses the system sans-serif font at the browser's default size, with the top bar on one row.
2. GENERALIZE: The page background is plain white, all text is black, and buttons use the browser's default gray, with no tints.
3. REMOVE: The thin black square selection outline; a selected gem is drawn at 1.1 times its size with a 4-pixel black outline instead.
4. The board sits centered on a rounded light-gray panel (#EEEEEE, 12-pixel corner radius) with a faint grid of 1-pixel #DDDDDD lines between the 8x8 cells.
5. Each gem has a 2-pixel #222222 outline; colors are red #E53935, orange #FB8C00, yellow #FDD835, green #43A047, and blue #1E88E5, with the yellow triangle included.
6. The Score number counts up from its old value to its new value over 0.4 seconds whenever it changes.
7. Each cleared line plays one soft sine tone of 80 milliseconds; the first tone is 440 Hz and each cascade step raises it by one semitone; no other sound plays.
8. The target is 500 on level 1, 750 on level 2, and 1000 on level 3 and every level after.
9. ADD: Each cleared line shows a black "+20" text popup, 18 pixels tall, rising 30 pixels and fading out over 0.6 seconds at the position of the cleared gems.

## Build 2

Playable: [`builds/2/`](../builds/2/index.html). Build notes sent to the agents afterwards: [`process/build-notes-2.md`](../process/build-notes-2.md).

## Field note

This is the stage where a look arrived, and the look chosen was the absence of one: system font, white page, black text, the browser's own gray buttons, now written into the list as decisions. Sound arrived one stage after its off switch was removed. Vision's cap on the target made every level from 3 onward the same level. Trust's critique asked for "a clear signal that their choices affect the score"; nobody took it up.
