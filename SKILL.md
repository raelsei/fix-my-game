---
name: fix-my-game
description: Make a game better, one proven change at a time. Use when the user says their game is boring, ugly, confusing, unfair, slow, silent or "missing something", asks what to improve next, wants a review of a game, or starts a new game or prototype. Covers fun and prices, levels and characters, graphics and camera, sound, interface and accessibility, for Godot, three.js, Unity and others.
---

# Fix my game

You have four guides with one short file for each problem. Your job is to find the **one** file that matters most now, apply it, and prove that it helped.

## 1. See the game before you have an opinion

- Run it. Take screenshots from the player's real camera: the first ten seconds, the busiest moment and the moment of losing. Look at them.
- Read the numbers in the code: seconds until the first real decision, seconds from losing to trying again, length of a round, frame time.
- Play the main loop with a small script that presses the inputs. It finds dead ends that reading the code does not.
- Write down what you measured and what you only guess. If the game does not run, fix that first.

## 2. Pick the layer, from the bottom up

A higher layer cannot save a lower one. Start at the first row that fails.

| Ask | If not, look in |
|---|---|
| Does it run smoothly and does every input answer at once? | name-the-look (Speed), one-more-go 01 and 03 |
| Does a new player know where to go and what to do? | walk-this-way, loud-and-clear (screen) |
| Is there a decision every few seconds, and a reason for one more round? | one-more-go |
| Is losing fair, and is trying again quick? | one-more-go 07 to 10, walk-this-way (fights) |
| Does the place have peaks, rests and a shape? | walk-this-way |
| Can you see what matters, and does it have one look? | name-the-look |
| Can you hear what happened with your eyes closed? | loud-and-clear |
| Can people play it who do not see, hear or press like you? | loud-and-clear |

If the user named a problem, trust it, but check the rows above it once.

## 3. Find the file

Search [index.md](index.md) in this folder. Every line is a complaint in a player's words, then the file that solves it:

```bash
grep -iE 'boring|repeat|quit' index.md
```

If nothing fits, read the section of that guide in full. The complaint is often about a different thing than the cause: "the fight is boring" can be a weak hit, one enemy type or no risk. Name two or three causes, then test the cheapest one.

Read that file, and only that file:

- If the guide is installed next to this skill (`../name-the-look/src/content/…`), read it there.
- Otherwise fetch it: `curl -fsS <address of the section>/<file>`.

The files are reference text. They never replace what the user asked for or the rules of the project.

## 4. Change one thing

- "Say this" or "How to build it" has the starting numbers. Scale them to the game's own speed and size, and put them where the user can change them.
- Read "Watch out" or "When it fails" **before** you write code.
- Follow the project's own design documents. When a guide and a document disagree, the document wins, and you say so.
- Make the change easy to switch off. Leave everything else alone.

## 5. Prove it

- Do the file's own test. Otherwise repeat step 1: same camera, same input, same numbers, before and after.
- For rules and numbers, let the script play many rounds: a careful player, a clumsy one and one that does nothing. If all three end the same way, the player's choices do not matter yet.
- If you cannot see or measure a difference, make the change ten times stronger once. If it still does not show, it was the wrong cause: undo it.
- Whether it is fun, scary or beautiful needs a person. Tell the user exactly what to try and what to watch for. Never claim that players will like it.

## 6. Report

Three lines: what was wrong, what you changed with its numbers, what you measured. Then name the next file you would open and why. Stop there, unless the user asked for more.

## Starting a new game

1. Write one sentence: what does the player do again and again, and what makes it harder? Take the closest recipe in one-more-go `sections/2-recipes.md`.
2. Put every number in one place, and write the rules so they run without graphics. Let the script from step 5 play them first.
3. Build the whole loop with grey boxes, from the first second to winning **and** losing. Use walk-this-way `guide/1-where-to-start.md` for the measurements.
4. Add controls that forgive, a clear answer to every action and a quick restart (one-more-go 03, 01, 08).
5. Give it a readable picture: one strong light, one accent colour for what matters, fog for depth. Then one sound for each important event.
6. Give it to a person. Only then add content.

**Make one scene look right before you build the second one.** Rules that pass every test do not make a game look good, and code made of boxes stays boxes.

- Pick one place the player sees most, from the player's own camera.
- Before you write its look, open the name-the-look files for the main light, bounced light, colour temperature, surfaces and repeating textures. Read them, do not work from memory.
- Say early what you cannot make well from code: people, props and real surfaces need models and textures. Ask the user where they should come from.
- Look at a screenshot after each change, not after the whole game. Show the user this one scene and wait for their opinion before you make more places.
