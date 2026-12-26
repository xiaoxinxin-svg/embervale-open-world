[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/xiaoxinxin-svg/embervale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/xiaoxinxin-svg/embervale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Contest:https://make.fun/bounty/best-open-world-game-20261224-0000
Bounty:https://make.fun/bounty/best-open-world-game-20261224-0000

# Embervale — A Tiny Open World

A complete browser-playable open-world RPG in a single HTML file. No dependencies, no build step — open `index.html` and play.

## What's inside
- **Exploration**: a 1600×1200 world with a village, lake, forest, meadow and campfire; camera follows the hero; minimap included
- **Quests**: a 6-step quest chain from Elder Mira — talk, slay slimes, gather herbs, defeat the Slime King, return for glory, then free-roam
- **NPCs**: Elder Mira (quests), Trader Bram (trade 2 herbs for a potion), Fisher June (lore)
- **Combat**: real-time sword combat against slimes and a crowned Slime King boss with HP bars, knockback, drops and respawns
- **Inventory**: herbs, potions, royal gems, gold; drink potions with Q
- **Progression**: XP, levels, max-HP growth, gold rewards
- **Day/night cycle**: clock, night tint, slimes get faster and hit harder at night; campfire heals
- **Save/load**: manual save plus auto-save to `localStorage`
- **Controls**: WASD / arrow keys to move, Shift to sprint, Space/J to attack, E to talk/gather, Q for potion; on-screen buttons for touch

## Run
Open `index.html` in any modern browser. Works offline.

## Submission notes
- Entry: `index.html` (single file)
- Suggested screenshots: village + quest marker, night combat, Slime King fight
- Bounty: Make the best open world game

## Repository layout

- `game/index.html` — the complete game (single file, no build step, no network requests; open it in desktop Chrome, works offline)
- `main.ts` — Node 22+ standard-library-only bundler: run `node main.ts` to write `output/` containing `game/`, `screenshots/` and `dossier.json` (deterministic, byte-identical across runs)
- `screenshots/` — real screenshots of the running game
- `LICENSE` — MIT

## Build the submission bundle

```sh
node main.ts
```
