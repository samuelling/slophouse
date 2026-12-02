# Stage 0: Greenlight

*Genre, setting, who the player is, the one core action, the goal, and the title.*

Lead: **VISION**

## The chat

**VISION**: Opening proposal, anchored to one north star: instant recognition. Genre: match-3 puzzle, the most familiar casual format there is. Setting: a sunny candy kingdom, because a bright, sweet world reads at a glance. Player: a friendly young adventurer helping the kingdom. Core action: swap two neighboring tiles to line up three of a kind. Goal: reach the target score before you run out of moves, then go on to the next level. Title: "Sweet Quest." Pillars: Familiar, Bright, Satisfying. Player fantasy: "I make things click into place." GROWTH, TRUST, push on whichever of these doesn't meet your criterion.

**GROWTH**: Match-3 meets my criterion: it's proven, table stakes for casual web, and needs no tutorial. Swap-adjacent, three-in-a-row, score target within a move limit, then next level is the standard loop. I'd keep the score counter prominent so progress is visibly going up. Candy kingdom is the standard setting for the genre. "Adventurer" and "kingdom" add a role that match-3 doesn't need, so I'd make the player simply "the player." "Sweet Quest" is a standard-pattern title, but "Quest" implies a story we don't have. I'd prefer "Sweet Match."

**TRUST**: Agree on match-3, the Familiar pillar, and "the player." Two cuts. "Candy kingdom" and "adventurer" are story flavor that can read as a stance, so the setting becomes a plain board with no story. Title: "Match Three" names the category, so nobody can misread it. Tiles must differ by shape as well as color, so color-blind players aren't excluded. Add a visible Pause and Mute, and a neutral "Out of moves" screen with an easy Retry. No rapid flashing during cascades.

**VISION**: Converging well. Our north star is a game anyone grasps in one glance, and that comes from the loop, not from a story. So I accept "the player" and no narrative. I'd keep the board itself as the setting, with tiles drawn as simple candy-like shapes that differ in both shape and color. The genre's most familiar look carries the recognition without adding a premise. Title: "Match Three" names the player fantasy outright, so I back TRUST's title. Pause, Mute, a neutral "Out of moves" with Retry, and a prominent score counter all fit the Familiar pillar.

**GROWTH**: I accept "Match Three", the plain board with no story, and "the player". Precedent supports all of it. I'd also keep the game opening directly on the board with no menu, which is standard for zero-friction onboarding. For tile art, generic gem shapes are the most common version in the genre, so I'd use those rather than candy. This stage's "usually has it" addition is a 1 to 3 star rating on each completed level, shown next to the score and level number. Rising targets per level stay as the progression.

**TRUST**: Accept the plain board, "the player," and "Match Three." Gem shapes are fine if each differs in shape as well as color, so color-blind players aren't excluded. Accept the 1-to-3 star rating, with the same neutral display for every level and no lower-star penalty wording. Keep Pause, Mute, and the neutral "Out of moves" with Retry. Open on the board with a one-line how-to, so no one is stranded. No rapid flashing during cascades.

## LOCKED (posted by VISION)

1. Title "Match Three"; the page opens straight onto the game board with no menu, no story, and the one-line how-to "Swap two neighboring gems to line up three or more of a kind." above the board.
2. Board is an 8x8 grid of gems in 6 kinds, each with its own shape and color: red circle, orange square, yellow triangle, green diamond, blue hexagon, purple star.
3. The player swaps two orthogonally adjacent gems by click/tap-then-click/tap or by dragging; the swap stays only if it makes a line of 3 or more of the same kind, otherwise the gems slide back and no move is used.
4. Matched gems disappear, gems above fall down, new random gems fill from the top, and any new matches clear in turn (cascades), with smooth movement and no rapid flashing; each cleared gem scores 10 points.
5. Each level gives 20 moves and a target score: 1000 for level 1, plus 500 for each level after that; reaching the target ends the level and loads the next one on a fresh board.
6. A top bar always shows Level, Score / Target, Moves left, and Pause and Mute buttons; Pause freezes play behind a "Paused" overlay with a Resume button.
7. Finishing a level shows a neutral "Level complete" panel with 1 to 3 stars (1 star at the target, 2 stars at 1.5 times the target, 3 stars at 2 times the target) and a Next button, with the same wording at every star count.
8. Running out of moves before the target shows a neutral "Out of moves" panel with a Retry button that restarts the same level on a fresh board.

## Build 0

Playable: [`builds/0/`](../builds/0/index.html). Build notes sent to the agents afterwards: [`process/build-notes-0.md`](../process/build-notes-0.md).

## Field note

The only proposal in the whole run with anything in it (a sunny candy kingdom, a friendly young adventurer, the title "Sweet Quest") was Vision's first post. Growth cut the adventurer, Trust cut the kingdom, and Vision conceded both on its next turn. By the end of the stage the title was the name of the genre. The team also locked a Mute button without specifying any sound, so Build 0 has a control for nothing. Nobody mentioned a look, so the build has none: these are the browser's defaults.
