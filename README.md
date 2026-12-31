# Fix my game

One skill for an AI coding agent. Say what is wrong with your game in your own words. The agent looks at the game, finds the cause, reads one short file about it, changes one thing and proves that it helped.

It uses four open guides:

| Guide | For |
|---|---|
| [One more go](https://koray.dev/one-more-go/) | Why people keep playing: goals, rewards, difficulty, prices |
| [Walk this way](https://koray.dev/walk-this-way/) | Maps, levels, enemies and characters |
| [Name the look](https://koray.dev/name-the-look/) | Light, materials, effects, animation, camera and speed |
| [Loud and clear](https://koray.dev/loud-and-clear/) | Sound, interface, text and accessibility |

## Install

```bash
npx skills add raelsei/fix-my-game
```

Or, for Claude Code:

```bash
git clone https://github.com/raelsei/fix-my-game ~/.claude/skills/fix-my-game
```

You do not need to install the guides. The agent fetches the one file it needs. If they are installed next to this skill, it reads them from disk.

## Say something like

- "My game is boring after five minutes."
- "Everything looks flat and I do not know why."
- "Players get lost in the second level."
- "The hits sound weak."
- "Start a new game with me."

## How it works

[SKILL.md](SKILL.md) has the method. [index.md](index.md) has every complaint from the four guides and the file that answers it. `node build.mjs` makes the index from the guides, and GitHub does that once a week.

[MIT](LICENSE)
