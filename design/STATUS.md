# Kirakotoba

## Requests
1. `A magical girl puzzle game. It should certain support Japanese and English and use voices saying words either to accentuate or incorporate into the puzzles. The style should be cute anime girl with outrageously ornate outfits. There could be a fashion/glamous element. It could have a story mode and some RPG elements. Could have roguelike elements. --publish cloudflare --no-confirm --gamepad --feedback on --share-design --art-sheet --walkthrough --trailer --budget 50`
2. `Oh, this game idea credit should say Sarah Busche & Rich Conlan`
3. `It's fine to have added Japanese voices.`
4. `The intent wasn't necessarily a learning Japanese kind of puzzle. What sort of puzzle ar eyou doing?` then `No, this sounds interesting. Let's see how it lands.`
5. `If there are spells, they should have cool special fx. Is there outfit changing? Not saying we need it,but if we have it, it should be cool.` (must-haves: a finishing move per dress, Transform in battle, twirl changes in the Atelier)
6. `You should probably have some ability to customize your outfit, even if just adjusting colors? Not required, but could fit?` (Dye Studio: main, accent, trim; looks only. Test in tools/art/dye_test.py works on skirts; needs a proper mask per dress)
7. `Make sure the bug reporting does cover the new repo. Why can't you check?` (it does: a test report arrived; its picture was fixed)
8. `--bug-check`
9. `Go ahead and file and fix whatever bugs you find.`
10. `The Japanese was meant to be optional as the in-game puzzle text, but not everything. It wasn't like i18n, so changing the form to Japanese would be wrong, but now I'm worried it may be too Japanese?` (the bug form stays in English)
11. `Story scenes can stay in Japanese if subtitled properly. It's fine to have Japanese text for style in places, as you noted with the logo, but somebody shouldn't have to read Japanese to play and understand the game.`
12. `You can make the changes and publish, fix the trailer, walkthrough, etc. You don't have to show me first.`

## Settings
- Platform: both. Target: web. 3D: no. Stop-motion: no. Scope: medium-large (story about an hour, plus an endless roguelike). The game is in `game/`.
- Gamepad: yes. Feedback: on (players' reports go through the report server). Rounds: 2. Budget: $50. Mockups: $5
- No-confirm: yes (safety stops still stop)
- Publish: Cloudflare, kirakotoba.synapticnoise.com, repo zeveck/kirakotoba. Gallery: zeveck/synapticnoise. Plans page: yes. Art sheet: https://synapticnoise.com/plans/kirakotoba/art/ . Making-of: on
- Credit: Sarah Busche & Rich Conlan (the person said so, 2026-12-27; use it on the Credits screen, README, plans page and gallery)
- ElevenLabs plan: creator (paid, no credit line)
- Voices: five library voices, one per character, approved by the person on 2026-12-27. Add no others without asking; `tools/audio/allowed-voices.json` enforces it.

## Phases
- [x] 1 Brief
- [x] 2 Design
- [x] 3 Design review: two rounds, all 60 findings fixed (REVIEW_LOG.md). Design page: https://synapticnoise.com/plans/kirakotoba/
- [x] 4 Art and audio: see ASSETS.md. Botan's hand-drawn animations and the photo stickers weren't made; all movement is in code
- [x] 5 Build: 21 stages and a finale, Atelier (dresses, dye, accessories), photo studio, Dream Runway, settings, credits, bug reports, offline play. After adding text, run `tools/font.py`
- [x] 6 Play-test: `node --test tests/*.mjs`; the whole story in one go in both languages; the whole Dream Runway; controller and keyboard
- [x] 7 Final review: a playtester and two rounds of bug hunting, everything fixed
- [x] 8 Polish review: everything that cleared the bar fixed
- [x] 8 Walkthrough: https://synapticnoise.com/plans/kirakotoba/walkthrough/ . Trailer: media/trailer.mp4, page: https://synapticnoise.com/plans/kirakotoba/trailer/
- [x] 9 Published: https://kirakotoba.synapticnoise.com/ (Cloudflare project kirakotoba)
- GitHub preview image: to upload (none set): media/github-social.jpg

## Bug check (2026-12-27)
Three fresh reviewers (player, bug hunter, polish) at six sizes in both languages. No must-fix. Each finding is an issue on the repo; all fixed, one commit each, published 2026-12-28.
- #2 New game looked dead while loading, and a second press doubled the first line: fixed
- #3 Hint glow and captions ignored a change from the pause menu: fixed
- #4 Vibration off didn't stop battles or controller rumble: fixed
- #5 Finale: her reply opened over the pause menu: fixed
- #6 Leaving right after the winning hit lost the win: fixed
- #7 Runway: a double press acted on the next screen: fixed
- #8 Skipping a stage twice gave two rewards: fixed
- #9 Runway: a battle could open after the run ended: fixed
- #10 The word bubble was off the top on a phone on its side: fixed
- #11 The listener covered the speaker on upright phones: fixed
- #12 Story pictures cut people off on upright phones: fixed (each picture's part is `PART` in scenes.js)
- #13 Screens blinked dark: fixed
- #14 The level bar looked empty: fixed
- #15 Photo Zoom cut off her head: fixed
- #16 Settings rows overlapped on shorter phones: fixed
- #17 Atelier buttons covered the dress's words: fixed
- #18 Story tests couldn't run from a fresh copy: fixed
- #19 The bigger word list opened off screen in landscape: fixed
- #20 Rainbow words weren't explained: fixed
- #21 Tile words were tiny on big screens: fixed
- #22 Stage 13 gave no advice: fixed

Noticed, not changed: the locked Dream Runway button doesn't say when it opens; Skip overlaps the info card in the finale on upright phones; the front enemy on stage 12 sits among the girls' skirts; Shijima's finale portrait shows her last dress early; How to play doesn't mention Transform for mouse and touch.

## All text in English (2026-12-29)
The menus, story and tips are always in English. The first screen and Settings choose English or Japanese for the puzzle words and voices only. Japanese words show their sound and meaning, and Japanese voices have English subtitles. Old Japanese saves carry over as Japanese words with English text. Trailer, walkthrough, README, website and design updated to match.
