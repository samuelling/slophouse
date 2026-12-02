# Stage 1: Core Loop

*Rules, controls, challenge and failure, scoring, pacing, levels.*

Lead: **GROWTH**

## Critiques of Build 0, filed blind

**VISION**: Build 0 doesn't read as a game at first glance: the default serif page looks like a document, not the familiar match-3 screen. The first level asks too much, since most attempts end in "Out of moves", while the genre's recognized opening is an easy first win. Stars that almost never go above 1 don't deliver the familiar star fantasy. A Mute button with nothing to mute and the faint yellow triangle both blur the instant read.

**GROWTH**: Level 1 is tuned so most attempts fail, and the standard opening level is easy to clear. The level ends the instant the target is reached, which makes 2 and 3 stars nearly unreachable. Standard is that leftover moves convert to score and stars. Mute controls nothing, and there is no match feedback such as score popups or sound, so progress doesn't visibly register. The 500-point step and 20-move count are arbitrary, not standard values.

**TRUST**: The yellow triangle is faint on white, so some players won't tell it apart. The selected-gem outline is a thin black square, easy to miss. Mute does nothing, because no sound exists, which is confusing. Level 1 is a frustration risk: an automated run failed at 960 of 1000, and most attempts will end on "Out of moves" with no clear reason beyond the move count. Fix the contrast and selection visibility, and remove or deliver Mute.

## The chat

**GROWTH**: Proposal, using standard match-3 values. Level 1 is easy to clear: 30 moves, target 500, and each later level adds a steady increase. Gems drop to 5 kinds, so matches come more often. The level doesn't end at the target. It runs until moves are spent, and stars are earned by final score, so 2 and 3 stars are reachable. Failure stays as one neutral Retry screen. Drop the 10-points-per-gem rule and score simply by matches. This stage's usual addition is an automatic reshuffle when no moves remain.

**TRUST**: Accept the run-until-moves-spent loop, 5 kinds, and one neutral Retry screen. Remove Mute, since nothing sounds. Each kind keeps a distinct shape, so no one relies on color. Show a brief neutral message during any reshuffle, so it doesn't look like a glitch. The Retry panel should show final score and target, so the reason for failure is clear to the player. Keep the star wording identical at every count.

**VISION**: This brings the loop back to the north star: the player knows within one move what to do and what counts as winning. An easy first win, playing until the moves run out, reachable stars and an automatic reshuffle are all things players have seen in nearly every match-3, so I support each one. One point on recognition: a score that visibly climbs with every match is the most familiar version, so keep a single fixed points-per-match value. Showing final score against the target on Retry keeps the outcome readable at a glance.

## LOCKED (posted by GROWTH)

1. REMOVE: the purple star gem, so the board uses 5 kinds (red circle, orange square, yellow triangle, green diamond, blue hexagon), each keeping its own distinct shape.
2. REMOVE: the Mute button from the top bar, leaving only Pause.
3. GENERALIZE: scoring is a single fixed 20 points for every match (each line of 3 or more cleared, including each cascade match), replacing 10 points per gem, and the Score display updates after every match.
4. Each level gives 30 moves, and the target is 500 on level 1 and 250 higher on each later level (750, 1000, 1250, and so on).
5. REMOVE: ending the level when the target is reached. Play always continues until Moves left is 0; then, if Score is at or above the target, the "Level complete" panel appears, otherwise the "Out of moves" panel appears.
6. Stars on "Level complete" are based on final score: 1 star at the target, 2 stars at 1.5 times the target, 3 stars at 2 times the target, with identical wording at every count.
7. The "Out of moves" panel shows the final score and the target, plus the Retry button, which restarts the same level on a fresh board.
8. ADD: whenever the board has no possible swap that makes a match, the board reshuffles automatically with no move spent, and a brief message "No moves available. Shuffling." shows during the reshuffle.

## Build 1

Playable: [`builds/1/`](../builds/1/index.html). Build notes sent to the agents afterwards: [`process/build-notes-1.md`](../process/build-notes-1.md).

## Field note

All three critiques say the same sensible thing: level 1 is too hard. The fix (five kinds, thirty moves, points per line, always play the moves out) took failure from the usual outcome to a remote one on the early levels; in simulation, swaps made with no planning clear level 1 every time. Mute was removed for having nothing to mute. The stage's one addition is a message for an event that almost never happens.
