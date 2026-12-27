# Kirakotoba

## Requests
1. `A magical girl puzzle game. It should certain support Japanese and English and use voices saying words either to accentuate or incorporate into the puzzles. The style should be cute anime girl with outrageously ornate outfits. There could be a fashion/glamous element. It could have a story mode and some RPG elements. Could have roguelike elements. --publish cloudflare --no-confirm --gamepad --feedback on --share-design --art-sheet --walkthrough --trailer --budget 50`
2. `Oh, this game idea credit should say Sarah Busche & Rich Conlan`
3. `It's fine to have added Japanese voices.`
4. `The intent wasn't necessarily a learning Japanese kind of puzzle. What sort of puzzle ar eyou doing?` then `No, this sounds interesting. Let's see how it lands.`
5. `If there are spells, they should have cool special fx. Is there outfit changing? Not saying we need it,but if we have it, it should be cool.` (must-haves: a finishing move per dress, Transform in battle, twirl changes in the Atelier)
6. `You should probably have some ability to customize your outfit, even if just adjusting colors? Not required, but could fit?` (Dye Studio: main, accent, trim; looks only. Test in tools/art/dye_test.py works on skirts; needs a proper mask per dress)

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
