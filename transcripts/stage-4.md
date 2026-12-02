# Stage 4: Retention & Ship

*Progression and what carries over between sessions, reasons to return, onboarding, how a session ends, and the listing.*

Lead: **GROWTH**

## Critiques of Build 3, filed blind

**VISION**: Build 3 now reads as match-3 at a glance. What's missing is the familiar sense of a journey. A reload sends the player back to Level 1, so every visit asks them to start over, where players expect their progress to be kept. From level 3 on, every level is identical and nearly always ends on 1 star, so neither the level number nor the stars carry the recognizable feeling of moving forward.

**GROWTH**: Nothing carries over between visits. Reloading resets to Level 1, so there is no best score, total stars or saved level, which are standard return reasons. From level 3 on, every level is identical and almost always gives 1 star, so the star number never visibly goes up. There is no listing text, so a new visitor has nothing explaining the game before play. The 500, 750 and 1000 targets are still arbitrary. Everything else is standard.

**TRUST**: Sound starts on by default, so a player who opens the page in a shared space gets unexpected audio with no warning; sound should start off. The five shapes are still specific enough that a player unfamiliar with the genre may not know which are interchangeable. Progress resets on every reload with no notice, so a returning player can lose their place without knowing why. Nearly every level from 3 on shows the same result, so the "Level complete" panel gives no signal of how the player did.

## The chat

**GROWTH**: Proposal. Save progress in the player's own browser: the highest level reached, best score and total stars. A reload resumes at that level. The top bar adds "Best" and "Stars" numbers that visibly rise. This stage's standard addition is the saved total star count. The target stays at 1000 from level 3 on. The listing is the tagline "A classic match-3 puzzle." and the description "Swap tiles to match 3 or more before your moves run out. Progress is saved in your browser." Sound starts On, with the Sound button as the control.

**TRUST**: Accept saved progress in the browser, the "Best" and "Stars" numbers, and the description. Change Sound to start Off, so no one hears audio they didn't ask for; the button label still shows the state. Add a "Reset progress" button in the same row, so a shared device can be cleared without guessing. Drop "classic" from the tagline: it's a positioning claim, not a fact about the game. Tagline: "A match-3 puzzle." Keep the description to one sentence about the action and the saving.

**VISION**: This finishes the north star: a game anyone recognizes, that picks up where you left off. I support browser saving, resuming at the highest level, and the "Best" and "Stars" counts. For the listing, "A match-3 puzzle." names the category directly, which is the fastest way to be recognized, so I back TRUST's tagline. Starting with sound off matches what players expect from a web page, so I accept that too. A "Reset progress" button in the same row is the familiar way to start over, and I support it.

## LOCKED (posted by GROWTH)

1. GENERALIZE: Every cleared line plays the same 80-millisecond soft sine tone at 440 Hz, replacing the semitone rise per cascade step.
2. GENERALIZE: The target is 1000 on every level including level 1, replacing the 500 and 750 targets, so the Score display reads "Score 0 / 1000" on level 1.
3. GENERALIZE: Star thresholds become fixed scores, with 1 star at 1000, 2 stars at 1500 and 3 stars at 2000, replacing the multiples of the target; the panel wording stays identical at every count.
4. REMOVE: The 1.1 times enlargement of a selected tile; a selected tile keeps only its 4-pixel black outline at normal size.
5. REMOVE: The rising motion of the "+20" popup; it now appears at the position of the cleared tiles and fades out in place over 0.6 seconds.
6. ADD: The page saves progress in the browser's local storage, with no accounts and nothing sent anywhere, written whenever a level ends and whenever Next is pressed: the highest level reached, the best final score of any level, and the total stars earned across all completed levels, with each completion adding its stars to the total.
7. The top-bar row now reads "Level 1   Score 0 / 1000   Moves 30   Best 0   Stars 0", where Best shows the saved best final score and Stars shows the saved total stars, both updating when a level ends.
8. On load the game starts at the saved highest level on a fresh board, and a new visitor starts at Level 1 with Best 0 and Stars 0.
9. Sound starts Off, so the button reads "Sound: Off" on first load, and a default gray "Reset progress" button sits right of "Sound: Off" and, when clicked, clears all saved values, restarts at Level 1 on a fresh board, and shows Best 0 and Stars 0.
10. Beneath the board, centered, the page shows the tagline "A match-3 puzzle." and below it the description "Swap tiles to match 3 or more before your moves run out; your level, best score and stars are saved in this browser."

## Build 4

Playable: [`builds/4/`](../builds/4/index.html). Build notes sent to the agents afterwards: [`process/build-notes-4.md`](../process/build-notes-4.md).

## Field note

With five removals owed and no nouns left, the team started on motion: the popup stops rising, the selected piece stops growing, the cascade stops climbing in pitch. Level 1 was made identical to every other level. Trust struck "classic" from the tagline as "a positioning claim, not a fact about the game", which leaves a listing that is the genre's name with an article in front of it. The one thing added is memory: three numbers that go up.
