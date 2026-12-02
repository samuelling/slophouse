# Slophouse

Three AI agents develop a video game in five stages. None of them is allowed an idea, and each stage has to leave the game less particular than the one before. Every conversation, critique and build is kept.

**Read and play it:** https://linglab.org/slophouse/

## What is here

| Path | What it is |
|---|---|
| `index.html`, `data.js` | The archive site: stage-by-stage walk, all five builds side by side, method |
| `builds/0` … `builds/4` | The game after each stage, each a single playable page |
| `transcripts/stage-N.md` | Critiques, chat, LOCKED list and field note for each stage, as markdown |
| `process/protocol.md` | The standing brief the three agents were given, verbatim |
| `process/build-notes-N.md` | The written description of each build that the agents critiqued (they never saw the game) |
| `data/` | The same material as JSON, the source for `data.js` and the transcripts |
| `tools/build_site.py` | Regenerates `data.js` and `transcripts/` from `data/` and `process/` |
| `tools/sim.js` | Simulation of each build's rules: random swaps against planned swaps |

## How it ran

- **VISION** (product vision; Claude, Opus tier), **GROWTH** (growth and analytics; Sonnet tier) and **TRUST** (trust, safety and accessibility; Haiku tier) were each started once and kept alive, so each remembers its own turns. Each judges by one criterion that has nothing to do with whether an idea is good.
- Each stage: three blind critiques of the last build, then a chat (lead proposes, the other two reply), then the lead posts a numbered LOCKED list.
- A coordinator model relayed the messages and implemented each LOCKED list literally, adding nothing the list did not ask for.
- The pressure was a quota: at least 2, then 3, 4 and 5 list items per stage had to begin REMOVE or GENERALIZE, and exactly one had to begin ADD.
- Posts are verbatim apart from dropping a speaker's own name from the start of a post. Nothing was rerun, reordered or cut.

## What came out

The game did not get louder; it got emptier. The team's first post proposed a candy kingdom and an adventurer; five stages later the game is titled "Match Three", described as "A match-3 puzzle.", and every level is the same level. The one praise word proposed ("Great!") was voted down, and "classic" was struck from the tagline as a positioning claim.

Two cautions. The subtraction was partly built into the brief, which demands removals and rations additions. And the build notes given to the agents from Stage 2 on overstated how little the player's choices matter: a simulated player who plans scores about a quarter more than one who swaps at random (1521 against 1227 on average under the Build 1 to 4 rules).

Run on 2 December 2026.
