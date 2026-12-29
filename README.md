# Kirakotoba (きらことば)

*Draw a ribbon. Every real word is a spell.*

The three hundred bells of Suzunari have gone silent, and with them every good morning, sorry and thank you in town. Kotoha, who sews ridiculous dresses in secret, puts one on. You draw ribbons through tiles, the girls speak each part aloud as you touch it, and when the parts make a real word it becomes a spell, with roses, comets, swans or bees to match the dress.

**[▶ Play Kirakotoba](https://kirakotoba.synapticnoise.com/)** in your browser. It's all in English, and you can choose English or Japanese for the puzzle words and voices: every Japanese word shows how it sounds and what it means. No install, works on desktop and on phones, and with a controller.

![The title screen](media/screenshots/title.jpg)

[![Watch the trailer](media/trailer.jpg)](https://synapticnoise.com/plans/kirakotoba/trailer/)

## Suzunari and its people

| | |
|---|---|
| ![A battle on Bell Street](media/screenshots/battle.jpg) | ![The Atelier](media/screenshots/atelier.jpg) |
| **Battles.** Link words of one colour into a medley. Every enemy move has an answer. | **The Atelier.** Fourteen dresses. Each knows its own words and has its own finishing move, and you can dye them all. |
| ![A finishing move](media/screenshots/spell.jpg) | ![The Dream Runway](media/screenshots/runway.jpg) |
| **Finishing moves.** Much too much is the right amount. | **The Dream Runway.** A new run every time: pick doors, gifts and dresses, and carry your HP to the end. |

There are 21 stages in three chapters and a finale: battles, sealed letters to solve, echoes to repeat from memory, and shows where the crowd wants a different girl every time.

## How to play

- **Weave:** drag through touching tiles of one colour to spell a word from your list. Longer is stronger, and two words on one ribbon make a medley.
- **Transform:** fill the Glamour bar, then press the button. For a few spells, every colour joins together.
- **Answer the enemy:** the coloured label beside its next move says which word stops it.
- **Keyboard:** arrows (with Q, E, Z and C for diagonals) and Enter. T transforms, H gives a hint in a letter. **Pause:** Esc or P. **Mute:** M.
- **Controller:** stick or d-pad to move, the bottom button to weave. *How to play* in the game shows your controller's own buttons.
- On a phone, drag with a finger, holding it either way up. You can install it as an app (Settings, or your browser's menu) and play offline.

Every tile and spell is spoken, but everything is written too, so it plays fine without sound. Your progress is saved in your browser. If you lose, you still keep half the experience, and after three tries Botan will offer to help.

## How it was made

Kirakotoba was made by [Claude Code](https://claude.com/claude-code) with [gamegen](https://github.com/zeveck/gamegen), from this request:

> A magical girl puzzle game. It should certain support Japanese and English and use voices saying words either to accentuate or incorporate into the puzzles. The style should be cute anime girl with outrageously ornate outfits. There could be a fashion/glamous element. It could have a story mode and some RPG elements. Could have roguelike elements. --publish cloudflare --no-confirm --gamepad --feedback on --share-design --art-sheet --walkthrough --trailer --budget 50

Then, along the way:

> Oh, this game idea credit should say Sarah Busche & Rich Conlan

> It's fine to have added Japanese voices.

To be clear that it's a puzzle game, not a language course:

> The intent wasn't necessarily a learning Japanese kind of puzzle. What sort of puzzle ar eyou doing?

> No, this sounds interesting. Let's see how it lands.

For the finishing moves and transformations:

> If there are spells, they should have cool special fx. Is there outfit changing? Not saying we need it,but if we have it, it should be cool.

And for the dyes:

> You should probably have some ability to customize your outfit, even if just adjusting colors? Not required, but could fit?

gamegen designed the game, had review agents polish the design, made the art, music, voices and sound with these plugins, built it, and play-tested it:

- [imagegen2](https://github.com/zeveck/imagegen2): the girls and their dresses, faces, enemies, accessories and the pieces of every spell
- [nanogen](https://github.com/zeveck/nanogen): the town, the opera house, the map and the story pictures
- [audiogen](https://github.com/zeveck/audiogen): the voices in both languages, 13 pieces of music and the sound effects

The girls' movements, the transformations and the finishing moves are animated in code. The design is in [`design/`](design/), and there's an [art sheet](https://synapticnoise.com/plans/kirakotoba/art/) and a [walkthrough](https://synapticnoise.com/plans/kirakotoba/walkthrough/) of one whole run (it gives away the ending).

## Tests

`node --test tests/*.test.mjs` checks the story text, that every letter puzzle can be solved, that echoes and the finale always have the words they ask for, that every dress and accessory does something, and that simulated players can both win and lose the Dream Runway. `node tools/sim.mjs` plays the battles hundreds of times to check their difficulty.

## Playing locally

Kirakotoba is a plain web page with no build step. Serve the `game` folder with any static web server, for example:

    cd game
    python3 -m http.server 8000

then open http://localhost:8000.

## Credits

Game idea: Sarah Busche & Rich Conlan.

Typeface: Zen Maru Gothic, under the SIL Open Font License 1.1 (in `game/fonts/OFL.txt`).
