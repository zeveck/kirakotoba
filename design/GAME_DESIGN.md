# Kirakotoba (きらことば)

*Say it with sparkle. / ことばは、まほう。*

## Pitch
Draw a ribbon through tiles and the girls speak each piece as you touch it: き, ら, き, ら… 「キラキラ！」. Real words become spells, and the words you know come from the ridiculous, gorgeous dresses you're wearing. A magical-girl puzzle RPG, fully voiced, and complete in English or in Japanese.

## Settings
- Platform: both. Target: web (plain HTML and JavaScript, ES modules, no build step)
- Scope: medium-large: the request names a story mode, RPG elements and roguelike elements
- Kinds: puzzle, RPG, roguelike
- Budget: $50, about $5 of it kept unspent for the end
- Tools: imagegen2, nanogen, anim8gen, audiogen; playwright-cli; ffmpeg and Pillow (both installed)
- Credit: Sarah Busche & Rich Conlan (Credits screen and README only)
- Decisions: 2D; all text in English, with puzzle words and voices in English or Japanese; captions on by default; **all heroines are 19, college students, in ornate and modest costumes**

## The player's fantasy
You're a shy student who becomes dazzling by saying things out loud, in a dress with far too many ribbons.

## Core loop
- **10 seconds:** spot a word in the tiles, drag a ribbon through it, hear it built piece by piece, let go, and it bursts with a shout.
- **3 minutes:** beat a Hushling (or solve a letter, or win a show) before it silences you; earn sparkles and EXP.
- **Session:** buy a dress, get new words, look fabulous, go on with the story or try another Dream Runway.

**The game lives or dies by weaving:** dragging must feel silky, each tile must speak instantly, and there must always be a word to find.

## Weaving rules
Board: 6 columns × 5 rows. Each tile has a **colour** (whose voice it is) and one **part** (one kana, or one short English word). Tiles are rounded squares with a small corner badge, so colour is never the only cue.

| Colour | Badge | Girl | Side effect, only when the ribbon speaks a word |
|---|---|---|---|
| Rose | heart | Kotoha | heals 1.5% of max HP a tile; closes a Wound |
| Gold | star | Sena | +20% damage |
| Mint | flower | Claire | guard: soaks 2% of max HP a tile from the next hit; braces against a Heavy hit |
| Violet | moon | Shijima (after the story) | a word of 3+ parts delays the enemy 1 turn, once per enemy move |
| Pearl | circle | nobody, no part | none; half damage |

1. **Party:** 1 to 3 girls. Stage 1 Kotoha; stages 2 to 7 with Sena; from stage 8 with Claire. After the story Shijima can swap in for anyone. **Only the colours of the girls present, plus pearls, ever fall** (a pearl is half as likely as a girl's colour).
2. A ribbon runs through touching tiles (8 directions) of **one colour**. No tile twice. Going back a tile unpicks it.
3. **Any ribbon of 2 or more tiles casts,** so there's always something to do. Without a word it only does a little damage.
4. If part of the ribbon spells a word you know, in order, that word is **spoken**. Several separate words in one ribbon make a **medley**. Each different word counts once a ribbon.
5. **Nested words** (だいすき holds すき; I·REALLY·LOVE·THIS holds LOVE·THIS) are a flourish: the small word flashes gold inside the big one for a flat **+2**. They don't raise the medley count. Longest words are counted first; a word sharing only some tiles with a counted one gives nothing.
6. **Damage** = attack × [(0.25 a tile + word power) × medley + 2 per nested word]. Tile counts (damage, healing, guard) stop at 10. Percentage bonuses add together, then multiply once. Then × 1.5 if at least half the tiles are the enemy's weak colour, × 1.5 if it's dazed, × 0.5 if at least half are pearls. Gold's +20% also needs at least half the tiles.

| Parts | 2 | 3 | 4 | 5 | | Words in the medley | 1 | 2 | 3 | 4+ |
|---|---|---|---|---|---|---|---|---|---|---|
| Power | 4 | 9 | 16 | 22 | | Multiplier | 1 | 1.25 | 1.5 | 1.75 |

7. **Preview:** before release, the bubble shows the words, the damage and an icon for each effect ("braces", "closes the wound").
8. **Glamour gauge:** words fill it (parts × 5, max 100). Full: press **Transform! (変身)**. For the next 3 casts ribbons and words cross all colours, up to **12 tiles**. The gauge doesn't fill during Transform, from anything.
9. **Mixed ribbons (Transform):** healing and guard count only tiles of their own colour. A ribbon answers an enemy move for each girl whose word is in it. Each tile speaks in its own girl's voice; the word is shouted by the girl whose dress it's from. Rainbow tiles still join only each other. Planting still matches by colour, so the board is ready when Transform ends. A shield word may cross colours.

### The order of a turn
One function with no DOM in it, used by the game, the simulated players and the hints:
1. Read the ribbon and fix its words.
2. Shield check, then damage.
3. If every enemy is beaten, win at once: no enemy move.
4. Heal, close a Wound, set guard (a new guard replaces the old one if it's larger), fill the gauge, dress effect.
5. Free hushed tiles in the ribbon and tangles beside it; remove tiles, drop, refill.
6. An open Wound ticks. Take 1 off every timer (tangle, hole, Heart Word, Transform). Check for a loss.
7. Apply any delay, then take 1 off the countdown. At 0 the enemy moves: guard, then HP, then the loss check. It picks its next move.
8. Run the planting rule once, last, so the player only ever sees the finished board.

"Next cast" and "next turns" effects start with the following cast.

### What enemies do, and what answers it
Every countdown is **3 casts**. A move is an attack or a trick, never both. The next move is always shown with its countdown, its size and the colour that answers it.

| Move | What happens at 0 | Best answer |
|---|---|---|
| Hit | plain damage | any guard; otherwise race it |
| **Charge** | a huge hit | speak words of the enemy's **weak colour twice** before 0: the charge breaks, does nothing, and the enemy is **dazed** (next cast × 1.5) |
| **Wound** | 8% now, then 12% after every cast until closed | speak any **Rose** word |
| **Heavy hit** | a huge hit | make the **last** cast before it lands speak a **Flower** word: braced, it's halved, and guard soaks from what's left |

An enemy never picks a move nobody present can answer: without Claire a Heavy hit becomes a Charge, without Kotoha a Wound becomes a Hit, and the weak colour is always one of a girl present.

**Two enemies:** a cast hits the front one. Tap an enemy, or press V or R1, to bring it forward; it's free. Spare damage doesn't carry over. The stage's HP is split evenly. They share one countdown and take turns moving; when one falls the other makes every move. Delays, dazes and stings stay with the enemy they hit; only words that hit the charging enemy break its charge. A shield protects only its owner.

### The planting rule
Runs at step 8 of a turn and after the first fill. It counts only tiles that are readable and usable now.
1. If a shield is up and its word can't be made, plant that word.
2. Next, a visiting Heart Word.
3. Next, one word of the colour that answers the enemy's next move.
4. While fewer than **two** known words can be made, or none of 3+ parts, plant one that's missing.
5. **Medleys:** if the last board had none and this one has none, plant one girl's 2-part and 3-part words end to end. (A medley is two words of one girl with at most four of her tiles between.)
6. To plant: search all paths. A tile that already matches or has just fallen costs 0, an old tile 1; blocked tiles and tiles of words planted earlier in the list can't be used. Take the cheapest path. **Ties are broken at random between girls and words,** never by list order, or one girl gets most of the words.
7. An old tile that must change does it openly: a sparkle and a tiny chime. If no path is ever found (a bug), the board reshuffles free and says so.

Simulated in every battle below, tricks included, both languages: every board had two words with one of 3+ parts, the answering colour and the shield word. A medley was possible on 59 to 66% of boards and never missing twice in a row. Old tiles changed: 0.3 a cast on average, 6 at most; with a Heart Word visiting, 0.6 on average, 8 at most.

### Finding words
- **Word strip,** always visible between the enemy and the board: one row per girl in her colour, each word's parts spaced out. Parts light up as the ribbon collects them. Its space is reserved (6 lines) so nothing jumps.
- After 8 seconds without a move one makeable word glows softly on the strip (the answering colour first), then after 8 more its first tile does. Can be turned off.
- **Look at my words** opens the same list with power and effects.
- **Word of the moment:** each battle lends one word from a dress you aren't wearing (of a girl present), with a gold frame on the strip. It fills the gauge twice as fast.
- **Heart Words as rare finds:** once recovered, one visits about every second battle from the next chapter on. Its parts appear as rainbow tiles that join each other and nothing else, for 4 turns, and are kept makeable. It comes only when no shield is up and at most 2 tiles are blocked; while it stays, the enemy's tricks become Hits. A rainbow tile no longer needed, or whose turns are up, becomes a random part of a girl present. One at a time. A rainbow ribbon that isn't the whole word unravels at no cost.

| Heart Word | Power | Extra |
|---|---|---|
| おはよう / GOOD·MORNING·TO·YOU | 16 | frees every blocked or hushed tile |
| ごめんね / I'M·SORRY·MY·FRIEND | 16 | heals 30% |
| ありがとう / THANK·YOU·SO·VERY·MUCH | 22 | fills the glamour gauge |
| おかえり / WELCOME·HOME·MY·DEAR | 16 | all three (after the story) |

### Enemy tricks (each introduced alone)
At most **6** tiles are blocked at once, hushed ones included; a trick blocks up to 3. It never lands on one makeable word (chosen before it lands).
- **Hush:** the tile loses its writing and shows "…". Touch it and it still speaks: listen. It can be woven, and casting through it frees it, but planting neither counts nor changes it, so two readable words always exist besides. With captions on, or sound off or muted, touching it shows the text too. Never hush both of a close pair: か/が, き/ぎ, く/ぐ, た/だ, と/ど, は/ば, ひ/び, ZIP/ZAP, BUZZ/BUSY.
- **Tangle:** a tile can't be used until a tile next to it is cast. Loosens by itself after 4 turns.
- **Moth hole:** a cell is empty for 3 turns. It stays put and falling tiles pass it. When it closes, a new tile appears there.
- **Echo shield:** the enemy whispers a word. While the shield is up damage is 0, but healing, guard, gauge and answers still work. Any ribbon holding the word breaks it, and that cast does full damage. It's always a word on your strip. The caption shows it for 2 seconds on arrival and on every replay; while muted it stays up.
- **Spill:** turns a row one colour (of a girl present). The row's parts are re-rolled from that girl's words.

## Words
**Everything to read is in English** (changed 2026-12-29). The one choice, on the first launch and in Settings, is *Puzzle words and voices*: English or Japanese. Japanese words come with their sound under each tile and their meaning beside each word (Reading help, on by default), and the Japanese voices, story included, have English subtitles. Nobody has to read Japanese to play or follow the story; Japanese for style, like the logo, is fine. The Japanese interface and story text stay in the data, unused.

One kana per tile. The same number of parts in both languages, and nesting in the same dresses, so strength is equal by construction. English parts have at most 6 letters outside the Heart Words. Base words are always known; each dress adds its two. The two languages' words are matched in mood and length: they're shouts, not translations of each other.

| Girl / dress | 2 parts (base) | 3 parts | 4 parts (signature) |
|---|---|---|---|
| **Kotoha** | す·き / LOVE·THIS | | |
| Rose Fanfare | | え·が·お / BIG·BRIGHT·SMILE | と·き·め·き / HEART·SKIPS·A·BEAT |
| Strawberry Parade | | い·ち·ご / SWEET·BERRY·KISS | あ·ま·あ·ま / SWEET·AS·CAN·BE |
| Love Letter | | て·が·み / WRITE·ME·SOON | だ·い·す·き / I·REALLY·LOVE·THIS |
| Swan Coronation | | つ·ば·さ / SPREAD·YOUR·WINGS | は·ば·た·け / LET·YOUR·HEART·FLY |
| **Sena** | ほ·し / STAR·LIGHT | | |
| Midnight Concerto | | ひ·か·り / LIGHT·THE·SKY | き·ら·き·ら / SHINE·BRIGHT·ALL·NIGHT |
| Comet Cavalier | | と·ど·け / REACH·FOR·IT | ほ·し·ぞ·ら / RIDE·THE·STAR·LIGHT |
| Thunder Idol | | う·た·え / SING·IT·LOUD | び·り·び·り / ZIP·ZAP·ZIP·ZAP |
| Clockwork Galaxy | | ぎ·ん·が / SHINE·MILKY·WAY | ほ·し·く·ず / DANCE·IN·STAR·LIGHT |
| **Claire** | は·な / SUN·FLOWER | | |
| Garden Tea Party | | さ·く·ら / SPRING·IS·HERE | は·な·た·ば / BIG·BRIGHT·SUN·FLOWER |
| Greenhouse Queen | | わ·か·ば / GROW·LITTLE·LEAF | は·な·び·ら / SHINE·LITTLE·SUN·FLOWER |
| Honeybee Waltz | | ひ·ら·り / DANCE·WITH·ME | ぶ·ん·ぶ·ん / BUZZ·BUZZ·BUSY·BEE |
| Autumn Opera | | も·み·じ / RED·MAPLE·LEAF | は·な·み·ち / WALK·TALL·SUN·FLOWER |
| **Shijima** | つ·き / MOON·BEAM | | |
| Silent Sovereign | | し·ず·か / HUSH·HUSH·NOW | つ·き·か·げ / SHINE·SILVER·MOON·BEAM |
| Homecoming | | よ·ぞ·ら / CLEAR·NIGHT·SKY | た·だ·い·ま / I'M·HOME·AT·LAST |

Every Japanese entry is a real word or sound (つきかげ 月影 is moonlight, はなみち 花道 the walkway through a kabuki audience, ひらり a light flutter; とどけ, うたえ and はばたけ are commands, right for a shout). All 14 dresses nest alike in both languages. Simulated damage per dress, English against Japanese, one girl or three: one word a turn 0.98 to 1.04, best ribbon 0.97 to 1.07.

### What each dress does
The effect fires when its 4-part word is cast. Same in both languages. Each girl owns one dress of each tag (Shijima has two).

| Dress | Tag | Signature effect |
|---|---|---|
| Rose Fanfare (starter) | Elegant | gauge +15 |
| Strawberry Parade | Cute | heals 5% now and after each of the next 3 turns |
| Love Letter | Dreamy | heals double |
| Swan Coronation | Cool | frees every blocked or hushed tile |
| Midnight Concerto (starter) | Elegant | the next ribbon with a word counts one more word in its medley |
| Comet Cavalier | Cool | always hits as the weak colour |
| Thunder Idol | Cute | hits every enemy in full; against one enemy, +30% |
| Clockwork Galaxy | Dreamy | the enemy's countdown +1 |
| Garden Tea Party (starter) | Elegant | the guard soaks its full amount from each of two hits |
| Greenhouse Queen | Cool | the next refill also plants another signature word |
| Honeybee Waltz | Cute | stings: 20% of the damage again after each of the next 2 turns |
| Autumn Opera | Dreamy | every pearl becomes a Flower tile with a part |
| Silent Sovereign (starter) | Elegant | cancels the enemy's next move, once a battle |
| Homecoming | Dreamy | a Heart Word visits as soon as it may |

**Tags matter everywhere:** each stage, enemy and Runway act has a favourite tag, shown on its intro card. Every girl wearing it gives +10% damage in battle, or ×1.15 score in a show.

## Spell effects and outfit changes (must-have)
Effects play over the scene, never over the board, and the next ribbon can start as soon as the tiles have settled. A tap or button speeds any of it up. **Calmer effects** in Settings drops flashes, shake and zoom; even without it nothing flashes faster than 3 times a second.

**Style by girl:** Kotoha hearts and satin ribbons; Sena shooting stars and lightning; Claire petals and vines; Shijima moonlight and bells. Ribbons and sparkles take the main colour of the dress as worn.
**Size by word:** 2 parts, a quick burst (0.4 s). 3 parts, a full attack that crosses the scene (0.8 s). 4 parts, **the dress's own finishing move** (1.6 s): the girl sweeps in large wearing the dress, the word is written big in the air as she shouts it, the move lands, a hit pause, a shake. Words in a medley start 0.25 s apart without waiting for each other; only the last 4-part word brings its girl sweeping in.

| Dress | Finishing move |
|---|---|
| Rose Fanfare | gold trumpets rise and blow a spiral of roses that bursts into one giant bloom |
| Strawberry Parade | marching strawberries scatter as a giant layer cake drops from the sky, splat, cream everywhere |
| Love Letter | a flock of winged letters swirls in, seals the enemy up, and a wax heart stamps it shut |
| Swan Coronation | a feather storm parts for a great white swan that sweeps across with wings spread |
| Midnight Concerto | piano keys ripple into a road under the enemy; a baton stroke, and a column of notes erupts |
| Comet Cavalier | three sword-flashes draw a star, and a comet falls through the middle of it |
| Thunder Idol | speaker stacks rise, one huge chord, and a lightning storm dances on the beat |
| Clockwork Galaxy | the orrery unfolds, gears spin up, and ringed planets crash in one after another |
| Garden Tea Party | a teapot the size of a house pours a golden wave with teacups riding it |
| Greenhouse Queen | vines race in, a glass dome closes over the enemy, and it fills with flowers until it bursts |
| Honeybee Waltz | a swarm waltzes in formation, draws a honeycomb, and dives through it |
| Autumn Opera | a great fan opens, and one sweep sends a scarlet river of maple leaves |
| Silent Sovereign | all sound stops, curtains close on the enemy, and a hundred silver bells fall at once |
| Homecoming | a road of lanterns lights up, a full moon rises behind it, and its light rolls over everything |

| Heart Word | Effect (2 s, every girl present) |
|---|---|
| おはよう / GOOD·MORNING·TO·YOU | sunrise floods the scene and shutters fly open; blocked tiles shake off their dust |
| ごめんね / I'M·SORRY·MY·FRIEND | warm rain, then two ribbons tie themselves into one bow |
| ありがとう / THANK·YOU·SO·VERY·MUCH | bouquets rain from every side to applause |
| おかえり / WELCOME·HOME·MY·DEAR | a door of light opens and every window in town lights up |

**Transform in battle:** the eyes close-up; her silhouette in white light; ribbons wrap it; the worn dress is revealed from hem to headpiece; a pose with her sparkles. Full once a battle (3 s), under 1 s after that, always skippable. **The first transformation in the prologue** is the longest version (about 8 s, with music and a voiced line), from her college outfit to Rose Fanfare; Sena and Claire each get theirs on joining (5 s). **Atelier:** every change is a twirl (0.8 s) with effects in that dress's theme. No new pictures: base sheets and dresses share a pose, head position and scale.

**How they're made:** one particle layer in code (WebGL, with a plain canvas fallback) plus 24 painted effect sprites (asset list), glows and lettering in code. Target: 60 frames a second on a computer, at least 45 on an ordinary phone; particle counts step down by themselves when frames run slow. Sprites load with the dress that uses them.

## Controls
| Action | Mouse | Touch | Keyboard | Gamepad |
|---|---|---|---|---|
| Weave | drag | drag | arrows / WASD move; Q E Z C or the number pad go diagonally; Enter or Space starts, moves extend, Enter casts | stick or d-pad; bottom starts and casts |
| Unpick a tile | drag back | drag back | Backspace, or move back | right button (○) |
| Cancel ribbon | right-click | drag off the board | Esc | hold right button |
| Transform | button | button | T | top button (△) |
| Bring an enemy forward | click it | tap it | V | R1 |
| Speed up an effect | click the scene | tap the scene | X | R2 |
| Hear the echo again | button | button | R | left button (□) |
| Look at my words | button | button | Tab | L1 |
| Pause | button | button | Esc with no ribbon / P | Options |
| Mute | button | button | M | in the pause menu |
| Report a bug | pause menu | pause menu | Ctrl+Shift+F | hold Create |

- **Diagonals:** the first arrow or d-pad press waits 60 ms for a second one before it counts. The stick uses eight equal sectors, one step a push, repeating only after a 350 ms hold. The aimed tile is outlined before it joins.
- While weaving with keys or a controller the cursor only moves to tiles the ribbon can legally reach, which are lit. All menus work with every input; bottom confirms, right goes back.
- **Touch, portrait:** top to bottom: enemy and girls, word strip, Transform and echo buttons, board at full width (gaps 3 px, side margins 4 px). Tiles are 49, 56 and 61 px at 320, 360 and 390 wide. **Landscape:** board on the right, strip and scene on the left. Both orientations work.
- Hit areas are circles, so diagonals don't clip corners. A bubble above the finger shows the ribbon so far, large.
- **Text floors:** 12 px for the part, 9 px for the reading aid (when it's on). English parts are in title case ("Flower"), 2 px side padding, squeezed to 90% width at most. Below 56 px tiles, the reading aid moves to the bubble and strip. Measured in Zen Maru Gothic Bold: a 6-letter part fits at 14 px and "Welcome" at 11.8 px uncondensed on a 320 screen, so the floor holds.

## The story
Suzunari is a hillside shopping town known for its bells. Script: about 185 lines a language. All-ages tone.

**Kotoha's secret** runs through all of it: everyone sees and loves the dresses, and she can't say that **she made them**. At the first show (stage 6) the crowd asks who the dressmaker is, and she changes the subject. At the second (stage 13) Sena, who has guessed, covers for her. The Tailor of Regrets knows good stitching when he sees it, and nearly says so. In the ending she says it.

**Prologue.** Kotoha, 19, a shy fashion student, has sewn Rose Fanfare in secret and thinks it's far too much. One morning the bells stop, and people stop greeting each other. She finds Botan, a pincushion hedgehog who fell out of the bell tower, chased by a Mothling. Botan wants the bells back; Kotoha wants to help without speaking. The dress answers only when she says すき / LOVE·THIS aloud, about her own work, and then it answers in full: her first transformation. *Change: she makes a sound.*

**Chapter 1, The Morning That Lost Its Voice.** Sena, 19, a loud classmate, wants an audience for her concert, but nobody on Bell Street says hello any more. She pulls Kotoha along; Kotoha wants to go home. They learn the greetings were taken by shop dummies the town stopped noticing. Madame Mannequin wants somebody to wish her good morning again. Kotoha does it first, in public. *Change: おはよう is back; the two are friends, and Bell Street rings.*

**Chapter 2, The Quarrel at the Glass Garden.** Claire, 19, tends the greenhouse, and hasn't spoken to Sena since Sena missed the opening of her garden show. Each wants the other to apologise first. The Tailor of Regrets feeds on that: he unpicks everything he makes and wants company in it. Kotoha tries to smooth it over by saying it's nothing, which makes it worse. Sena finally says sorry with no excuse, and Claire admits she never said she was hurt. *Change: ごめんね is back; Claire joins, and Kotoha learns quiet isn't the same as kind.*

(Claire fights beside them from stage 8, coldly: she and Sena don't speak between stages until the boss.)

**Chapter 3, The Opera of Silence.** The opera house was closed when nobody came to say thank you. The Prima Donna wants applause and has forgotten her own song. Claire finds a hundred-year-old programme with a fourth name, Shijima, crossed out. Botan admits he was Shijima's pincushion, and that she took the bells. The girls give the Prima Donna one honest thank-you each instead of a cheer. *Change: ありがとう is back; the girls no longer want to beat the Quiet Queen but to reach her.*

**Finale, The Quiet Queen.** Shijima, a seamstress of 19 when time stopped for her, came home every evening, said ただいま and got no answer. So she wished for a world where nobody had to wait for one. She wants silence; Kotoha wants her to be heard. The girls stop fighting and say the three words to her. She whispers ただいま for the first time in a hundred years, and you answer おかえり. At the sunrise show somebody asks, once more, who made these. "I made them," says Kotoha, out loud. *Change: the bells ring, Shijima joins the college and the Atelier, and Kotoha has a name for what she does.*

## Structure and difficulty
Map: 21 stages in a line up the hill. Letters, echoes and shows can be skipped after three failed tries. Battles can't, but after three losses a "Botan helps" switch takes 25% off the enemy's strength, then 50%.

Damage is a share of the party's max HP. Moves repeat in the order given. Lv is the expected party level.

| # | Stage | Teaches | Tag | Lv | Casts | Weak | Moves | Hit / Heavy / Charge % |
|---|---|---|---|---|---|---|---|---|
| 1 | **First Ribbon:** Mothling, fixed board, can't be lost; the first word is すき / LOVE·THIS, and it alone bursts the moth's cocoon | weaving | – | 1 | 3 | – | none | – |
| 2 | battle: Mothling, Sena joins | **medleys:** the opening board holds one, glowing | Elegant | 1 | 7 | Gold | Hit | 18 / – / – |
| 3 | battle: Snip Crow | **Charge,** then **Transform** (below) | Cute | 2 | 8 | Rose | Charge, Hit | 20 / – / 45 |
| 4 | **letter** 4×3, 4 words (Kotoha's), 2 hushed tiles | letters; Hush, where nothing can hurt you | – | 2 | – | – | – | – |
| 5 | battle: two Mothlings | **Wound;** two enemies | Cool | 3 | 9 | Gold | Wound, Hit | 25 / – / – |
| 6 | **show,** target 130 | shows | Cute | 3 | 10 | – | – | – |
| 7 | boss: **Madame Mannequin** → おはよう | an enemy that hushes | Elegant | 4 | 14 | Gold | Wound, Charge, Hush, Charge, Hit | 30 / – / 50 |
| 8 | battle: Muffler Snake, Claire joins | **Heavy hit** | Dreamy | 5 | 9 | Mint | Heavy, Hit | 25 / 55 / – |
| 9 | **echo,** 6 rounds | echoes | – | 5 | – | – | – | – |
| 10 | battle: Zipper Imp | Tangle | Cute | 6 | 9 | Rose | Charge, Tangle, Hit | 30 / – / 60 |
| 11 | **letter** 4×4, 5 words (Claire's) | – | – | 6 | – | – | – | – |
| 12 | battle: Snip Crow and Zipper Imp | Echo shield | Cool | 7 | 11 | Gold, Mint | Heavy, Shield, Charge | – / 55 / 60 |
| 13 | **show,** target 180 | – | Dreamy | 7 | 10 | – | – | – |
| 14 | boss: **The Tailor of Regrets** → ごめんね | all three answers in one fight | Cute | 8 | 16 | Mint | Heavy, Wound, Charge, Shield, Tangle | – / 60 / 65 |
| 15 | battle: Static Cat | Spill | Cool | 9 | 10 | Rose | Charge, Spill, Hit | 35 / – / 65 |
| 16 | **letter** 5×4, 6 words (Sena's), 3 hushed tiles | – | – | 9 | – | – | – | – |
| 17 | battle: Music-box Knight | attacks with no pause | Elegant | 10 | 11 | Gold | Heavy, Charge, Wound | – / 55 / 60 |
| 18 | **echo,** 8 rounds | longer chains | – | 10 | – | – | – | – |
| 19 | battle: Chandelier Moth | Moth holes | Dreamy | 11 | 11 | Gold | Heavy, Hole, Wound | – / 60 / – |
| 20 | boss: **The Prima Donna Who Forgot** → ありがとう | nearly every trick in turn | Elegant | 11 | 18 | Rose | Charge, Heavy, Hush, Wound, Shield, Hit, Spill | 30 / 60 / 65 |
| 21 | **Shijima, the Quiet Queen:** 10 casts, 10 casts, then the last phase | – | Dreamy | 12 | 20 | Gold | Heavy, Charge, Wound, Hush, Hit, Shield | 25 / 55 / 60 |

- **Stage 3's Transform:** the Crow can't drop below 20% HP until its first Charge has resolved. Then the gauge fills by itself, a path joining one of Kotoha's words and one of Sena's across colours is planted and glows, and the Crow's HP is set to no more than that ribbon does. Weave it and it finishes the fight. Weave something else and the battle simply goes on.
- **Shijima's** picture changes at half HP. A loss in the second phase retries from there at full HP.
- **Enemy HP** = 11 × attack at the expected level × casts. Attack is 1 at level 1, +0.06 a level. Party HP is 60 + 6 a level.

**Does thinking pay?** Simulated players, starter dresses, expected level, 250 battles each in each language, no tags or accessories. Score = average HP left, a loss counting 0, the two languages averaged (they differ by at most 7, usually 1 or 2).

| Player | 2 | 3 | 5 | 7 | 8 | 10 | 12 | 14 | 15 | 17 | 19 | 20 | 21 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Answers the enemy, otherwise longest word | 84 | 96 | 81 | 99 | 71 | 100 | 85 | 89 | 98 | 86 | 86 | 88 | 84 |
| Answers the enemy with any word that does | 77 | 88 | 74 | 97 | 49 | 89 | 46 | 80 | 82 | 75 | 72 | 73 | 65 |
| Longest word every turn | 85 | 83 | 76 | 70 | 57 | 75 | 50 | 21 | 76 | 39 | 67 | 39 | 34 |
| Any word, at random | 78 | 73 | 65 | 59 | 30 | 65 | 19 | 22 | 53 | 25 | 41 | 28 | 17 |
| Long ribbons that speak no word | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Longest-word players win 62% of Tailor fights, 72% of the Prima Donna's and 68% of Shijima's; players who answer win at least 98% everywhere. Stage 2 has nothing to answer, and stage 5 only a little, on purpose.

### Kinds of stage
- **Battle:** as above. Losing keeps half the EXP; retry at once.
- **Letter:** a fixed board, no refill, no falling. Cover every tile with ribbons that each spell a word from the list shown (repeats allowed). All tiles belong to one reader, so colour gives nothing away and every part has her voice. Unlimited undo, reset, and a hint that lays one correct ribbon. When the tiles left can't be finished, the game says so at once: "This doesn't fit yet. Undo?"
- **Echo:** a voice says a word, then you weave it from memory. **The strip is hidden,** and the words come from dresses you don't own (then ones you aren't wearing), so an echo is also a shop window. Stage 9: one word for 3 rounds, then two in a row. Stage 18: two, then three from round 6. From the third round up to 2 tiles of each word are hushed: find them by touch. A round's words are planted on separate paths and re-planted if broken. Replay is free; three misses allowed; captions show each word for 2 seconds. No replays at all pays 20 extra sparkles.
- **Show:** no enemy. 10 casts to reach a target while the crowd cheers. A word from a **different girl than the last** adds 25% to the applause, up to +100%; the same girl twice resets it and that word scores half. Rose adds +1 to every later cast (up to +5), Gold scores +20%, and after Mint the next change of girl counts double. A word of another girl is always planted. Score = damage at attack 1 × applause × tag bonus. Simulated averages: taking turns 233 to 247, longest word 172 to 201, any word 127 to 140.
- **Finale, last phase:** a scripted board, not a battle. No HP, no turns. Colours are ignored. Only a Heart Word casts; any other ribbon gently unravels and costs nothing. The words not yet said are planted on separate paths and re-planted after each one (simulated: all present on every one of 3,000 boards). Then the board empties, Shijima whispers ただいま, and four tiles are left: おかえり.

### Making letter boards
Fill the grid with word paths, always starting from the empty cell with the fewest empty neighbours. Accept 1 to 4 solutions; order boards by how often random valid play gets stuck (about 60% on 4×3, 75% on 5×4). Story boards and a Runway bank of 40 per language (split between Kotoha's, Sena's and Claire's words) are baked by `tools/make-letters.mjs`, and a Node test solves every one.

### Dream Runway (roguelike), open after chapter 1
A seeded run of 9 stages in 3 acts (12 in 4 acts after the story; the last boss is Shijima's old shadow). Party HP carries over, and 10% comes back after each win. Two girls until Claire joins, then three.
- **Only enemies you've met and tricks you've been taught** appear, plus the Lace Ghost, who lives here and uses what you know. The last act's boss is the newest boss you've beaten, with a new order of moves; earlier acts use older bosses, and a giant Lace Ghost fills any gap. So the Tailor and the Prima Donna arrive only once you've beaten them.
- Between stages choose one of 2 or 3 doors: battle, elite (better reward), letter (heals 25%), boutique (spend).
- After each win **draft 1 of 3:** a **single word** from any dress you aren't wearing (one extra word a girl; a new one replaces it), an accessory (max 8), a dress swap for the run (from all dresses, owned or not), or embroidery.
- Each act has a favourite tag and a light (dusk, midnight, dawn).
- **Strength:** enemies are at the party's level. Base numbers: Hit 30%, Heavy 55%, Charge 60%, Wound 8% then 10%. Multiply by the act (0.85, 1, 1.15) and by 1.5 with two girls or 1.1 with three; no single blow over 70%. Battles are 7 casts, elites 9, bosses 12, × 0.9, 1, 1.1 by act. Simulated with no drafts and only fights: longest word wins 0 to 26% of runs, any answering word 45 to 70%, longest answering word 91 to 100%.
- **Payout:** 30 sparkles a stage cleared, 60 more an act boss, 100 more for a full run: about 550, or a dress every one or two runs. Each act cleared gives a new Dye Studio colour until you have them all. Beat an act boss while carrying drafted accessories and you **keep one for good.** Each boss's first Runway defeat gives a photo-studio frame and backdrop. Each full run unlocks a harder light (enemy blows +5%, five steps).
- Losing ends the run and pays for the distance. Quitting at any time keeps the run from the start of that stage.

## RPG
- **EXP by stage:** first ribbon and battles 30; letters, echoes, shows 20; bosses and the finale 60; a Runway win 15; replays half. Skipping a stage still gives its EXP, so nobody falls behind.

| Level | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Total EXP | 60 | 110 | 160 | 220 | 270 | 320 | 370 | 430 | 480 | 530 | 620 | 680 | 760 | 850 |
| Reached before stage | 3 | 5 | 7 | 8 | 10 | 12 | 14 | 15 | 17 | 19 | 21 | the end | – | – |

- **Sparkles:** first ribbon 60, battle 70, letter, echo or show 60, boss 150, finale 200; replays half. The story pays 1,760, all but 200 of it before the ending.
- **Dresses** cost 200 / 350 / 500 (three per girl beyond the starter). **After each chapter boss, choose one of three for free.** Homecoming is a gift for the ending. So the three free ones plus 200 + 200 + 200 + 350 bought make **6 or 7 new dresses by the story's end,** on top of the starters, with some left for embroidery. The first can be bought after stage 3.
- **Embroidery** +1 to +3: +1 power a step for that dress's words, at 80 / 160 / 320.
- **Accessories** (one per girl in the story). Seven come from first clears, marked with their stage. The Lantern Charm exists only inside Runway runs. The other ten are kept from the Runway; when all are owned, a kept one pays 60 sparkles instead.

| Accessory | Effect | Accessory | Effect |
|---|---|---|---|
| Postage Rosette (4) | word of the moment +4 power | Metronome Pin | every third cast hits again at half power |
| Bell Choker Charm (6) | the first ribbon with a word each battle counts one more word | Sugar Gloves | healing +30% |
| Earring of Echoes (9) | hushed tiles add 2 power each | Lace Parasol | what a hit doesn't use of the guard stays until used |
| Petal Fan (11) | guard +30% | Pearl Brooch | pearls do full damage |
| Star Buckle (13) | star casts +15% | Ribbon Spool | Transform lasts 4 casts |
| Quill Hairpin (16) | plain ribbons do double | Velvet Slippers | the first hit is halved |
| Moonstone Ring (18) | party HP +15% | Opera Glasses | weak colour ×1.7 |
| Honey Lozenge | 2-part words +2 power | Silver Thimble | tangles loosen in 1 turn |
| Tiny Metronome Bell | 3-part words +2 power | Lantern Charm (Runway) | heals 5% more after a win |

## Fashion
- **Atelier:** the girl full height in her dress; switch dresses with the twirl; words, effect, stats and tag beside her.
- **The worn dress is shown** in battle, casts, victory and the photo studio, never a stand-in.
- **Photo studio:** any worn dress; crop, flip, tilt, backdrop, frame, stickers; saves a picture.

### Dye Studio (a tab of the Atelier; priority: should)
- **Per dress:** a main colour and an accent colour (each the original or one of 12 curated swatches) and a trim in gold, silver or rose gold. Cosmetic only, never strength. Saved per dress; "Original" resets it at any time.
- **Swatches as rewards:** four swatches and gold from the start. The first clears of the three letters and two shows each give one, and each Runway act cleared gives the next: eight swatches, silver and rose gold in all.
- **Shown everywhere the worn dress is drawn:** battle, Transform, finishing moves, victory, Atelier, photo studio. Spell ribbons and sparkles take the main colour. **Tile colours never change,** and each girl's colour badge stays beside her, so she's recognisable whatever she wears. Painted story pictures keep the original colours, and the Dye Studio says so in one line.
- **How:** recoloured in code, keeping the light and shade (tried on three dresses with `tools/art/dye_test.py`: folds, lace and jewels survive well). Each dress ships a small mask with separate main, accent and trim regions; skin, eyes and hair are in none of them. The masks are made offline from an aligned helper picture per dress. The dyed picture is baked once to a canvas, at the size drawn, when colours change, never each frame.
- **Controls:** three rows of swatches and a reset button; mouse, touch, arrows and Enter, d-pad and bottom button. The change previews at once.

## Win, lose and progress
Win by finishing the finale. Losing a stage offers retry, change dress, or map. Saved: story progress, level, sparkles, dresses, accessories, dyes and swatches, settings, best shows, the current run. One save, versioned.

## What can't be undone, and the way back
| Puzzle or choice | What can't be undone | Order | Can it become unsolvable? The way back |
|---|---|---|---|
| Battle board | a cast; tiles used | any | No: the planting rule. If it ever finds no path (a bug), the board reshuffles free and says so |
| Echo shield | nothing: other words do no damage | any | No: its word is planted first, every turn. The echo button repeats it, with a caption |
| Charge, Wound, Heavy hit | the blow | any | No: a word that answers is planted every turn. Unanswered, they end in a loss you saw coming |
| Tangles, holes, hush | – | any | No: at most 6 blocked, never on one makeable word, all wear off or can be cast through |
| Letter | nothing: undo has no limit | any | Yes, by a valid word in the wrong place. The game says "This doesn't fit yet. Undo?" at once; undo, reset, hint, skip after 3 resets |
| Letter with hushed tiles | as above | any | As above; the hushed text stays known once heard |
| Echo stage | a miss | fixed rounds | No: words are re-planted. Four misses end the try: retry at once, skip after three tries |
| Show | a cast | any | Target missed: retry or change dress; skip after three tries |
| Finale, last phase | a word said stays said | any order | No: unsaid words are re-planted; other ribbons cost nothing. Leaving and coming back restarts only this phase |
| Beating a boss | – | – | Losing gives EXP, old stages replay, "Botan helps" after 3 losses |
| Buying, or a free dress | the choice | any | Never needed to go on: starters can win the story. The others stay in the shop, and replays pay sparkles |
| Runway draft or door | the choice; a replaced word | fixed | A poor run ends in a loss with a payout; the story is untouched |
| Closing the game mid-stage | that stage's moves | – | The stage or Runway stage starts again from its beginning |

## Screens
Language and sound check, title, town map, story scenes, stage intro (tag, enemy, trick), battle, letter, echo, show, victory, defeat, Atelier with its Dye Studio, boutique (Botan keeps shop, on the Atelier background), photo studio, Dream Runway (doors, draft, summary), how to play, settings (language, tiles and voices, reading aid when that differs, captions, word glow, music, effects, voices, vibration, screen shake, calmer effects, app), pause, credits.

## Juice
- **Must:** the ribbon follows the finger with a satin sheen and trailing sparkles; each tile pops, speaks, and rises in pitch of chime; the word written large in the air as it's shouted; enemy squash and shake; number pop-ups; dress sway and bounce; every spell effect, finishing move and outfit change above; the worn dress twirling at victory; an enemy's stitches popping, its bell ringing and its colours flooding back; colour and bells returning to a place after its boss; the cocoon in stage 1, thread drawn in code over the Mothling, bursting on the word.
- **Should:** crowd hearts in shows.
- **Nice:** the title reacts to touch.

## Art direction
- **Shared style line, in every prompt:** "polished modern anime illustration, soft cel shading with painterly highlights, clean fine lineart, pastel jewel palette of rose pink, champagne gold, mint and violet, soft rim light from the top left". Then **one** extra:
  - *girls:* "big sparkling jewel-like eyes, extravagantly ornate magical-girl costume (or: college outfit), fully clothed, closed neckline"
  - *Hushlings:* "enchanted lost sewing-room and theatre thing of felt, cloth and thread, visible hand stitching, one small glowing bell, sad and funny, full happy colours"
  - *places:* "anime background painting, no people, no text, no signs with writing, point of interest in the middle third, calm darker lower half"
  - *items and effect sprites:* "a single object, centred" (effects: "glowing, magical")

- **Palette:** rose #F26B9A, gold #F5C451, mint #58C9A3, violet #8D78E0, night plum #2B1B45, cream #FFF6EC.
- UI in code: cream cards, gold hairlines, plum text. Font: Zen Maru Gothic (OFL). A script subsets it from every story, UI and word file plus kana, Latin, arrows and ♪; a test fails on any missing character. The bug report box may fall back to the system font.
- Layout is fluid: the board is a canvas, menus and dialogue are HTML.

### How the girls and dresses are made
**Already made and accepted** (in `originals/`): base sheets for all four girls, all 14 dresses, Botan's master picture, all 8 Hushlings, all three bosses, 22 busts, the four cut-ins, and nine places. Kotoha's base is the style anchor.
1. **Base sheets** wear college outfits: cream blazer, plum pleated midi skirt with opaque tights, a ribbon in her colour, one handmade detail. Every dress was made from its girl's base: same face, pose, head position and scale, so one can dissolve into the other.
2. **One exception:** Homecoming was made from Shijima's base plus Silent Sovereign, so it's the same gown, opened. It is the reference for her busts and for story pictures 7 and 8.
3. **Check per girl:** heads cropped in a row must read as one person; dresses as black silhouettes at 150 px must read as different dresses.
4. Record head centre and foot line for each picture; code aligns them.
5. Later pictures of a girl or creature always use her accepted picture as the reference ("Made from" in the asset list).

### Character bible (paste into prompts)
**All girls:** visibly young adults, 19, about 6.5 heads tall. **Modest:** closed or lace-filled neckline, opaque bodice, skirt to the knee or longer, or shorts or breeches with opaque tights or high boots; no cleavage, no bare midriff. Hem and headpiece inside the 2:3 frame. Each keeps her **identity mark** in every dress.

**Kotoha (rose):** the shy one. Petite. Warm chestnut hair to the collarbone, blunt fringe, two small looped braids tied behind the ears; raspberry-pink eyes with a heart glint; soft round face. Mark: a small gold bell on a pink choker. Pose: one hand at the heart, the other offering a ribbon.

**Sena (gold):** the bold one. Tall, athletic. Honey-blonde hair in one high swept ponytail with a navy underlayer; amber eyes with star glints; strong brows, a confident grin. Mark: one star earring, left ear. Pose: hand on hip, arm thrown up.

**Claire (mint):** the gracious one. Medium height, soft build. Very long loose sea-green waves, two ringlets at the front; olive-gold eyes with petal glints; light freckles. Mark: a white daisy over the right temple. Pose: a curtsy, holding the skirt.

**Shijima (violet):** the lonely one. Tall, willowy, pale. Straight silver-lilac hair to the floor, hime cut; violet eyes with a crescent glint, half lowered. Mark: a crescent jewel under the left eye. Pose: fingers near her lips; hands open in Homecoming.

| Dress | Look |
|---|---|
| Rose Fanfare | wide bell gown like an opening rose, five tiers of petal-cut satin, blush to crimson; gold trumpet shoulder caps spilling ribbon; bodice laced with gold music staves; tilted mini top hat of roses |
| Strawberry Parade | tiered-cake dress, knee length, very round: whipped-cream ruffles, glossy red panels with gold seed beads, gingham underskirt, marching frogging, a strawberry shako with cream plume |
| Love Letter | slim column gown of layered cream envelopes and lace-edged paper, red wax-seal hearts down the front, airmail-stripe sash, a cape of folded letters like wings, quill and postage-rosette hat |
| Swan Coronation | mermaid line in white and ice pink, overlapping satin feathers, high swan-neck collar of pearls, a train folded round the feet like a sleeping swan, crystal feather crown |
| Midnight Concerto | midnight-blue tailcoat gown, skirt a fan of piano keys over gold tulle, violin-scroll epaulettes, constellation embroidery, baton hairpin |
| Comet Cavalier | musketeer in white and gold: knee breeches, high boots, asymmetrical comet-tail cape breaking into stars, jewelled breastplate, huge plumed hat |
| Thunder Idol | triangular: yellow and black zigzag pleats over shorts and opaque tights, stacked lightning ruffles, giant translucent bow like a speaker cone, bolt tiara |
| Clockwork Galaxy | copper and indigo hoop skirt whose open cage, over an opaque underskirt, is an orrery with ringed planets; gear lace, watch chains, clock-face collar, ringed-planet hat |
| Garden Tea Party | mint and cream crinoline draped like a tablecloth with doilies, teacup shoulder puffs, sugar-tong brooches, sweet-pea garlands, teapot-lid hat |
| Greenhouse Queen | a gown shaped like a glasshouse: leaded-glass panels with gold ribs over ferns and orchids on opaque green silk, fan collar of palm leaves, dome crown |
| Honeybee Waltz | puffed sleeves, beehive skirt in ribbed honey-gold tiers, brown velvet bands, hexagon lace with amber beads, sheer cape-wings, bonnet with curled antennae |
| Autumn Opera | layered kimono-inspired gown, long sleeves from green through gold to scarlet, maple brocade, huge fan-shaped obi bow, tasselled gold cords, comb of red leaves |
| Silent Sovereign | severe black-plum cathedral gown, padlock clasps, a ribbed collar that covers her mouth, black lace veils like closed curtains, hundreds of silver bells without clappers, crown of broken tuning forks |
| Homecoming | the same silhouette, opened: lavender and cream, curtains drawn back on a starry lining, the bells gold with clappers, collar down, lantern-moon crown, soft shawl |

### The Hushlings
**Family rule:** neglected sewing-room and theatre things of felt, cloth and thread, one glowing bell inside: the stolen voice. Readable at 200 px. Sad and funny, never gory. **They're painted in their restored, full colours; code makes them dull** (desaturated, plum tint, dusty) and draws the sewn-shut mouth as an overlay at a recorded spot. When beaten, the stitches pop, the bell rings and the colours come back.
- **Botan** (ぼたん: button, and peony), the mascot: a round rose-velvet pincushion hedgehog, cream face, pearl-headed gold pins for spines, a peony ruff, a peony and ribbon over one ear, one big gold button on the tummy.
- **Mothling:** a slim fuzzy moth, doily wings, button eyes. **Snip Crow:** gold scissor beak, plum ribbon-scrap feathers, cotton-reel feet. **Muffler Snake:** an endless mint-striped scarf, needle fangs. **Zipper Imp:** a raspberry velvet jester purse with a zip grin. **Static Cat:** lilac and pink fluff with clinging socks. **Music-box Knight:** blue armour, a wind-up key, a cylinder in the chest, a needle lance. **Chandelier Moth:** crystal wings, candle antennae. **Lace Ghost** (Runway only): a lace veil with nobody in it.
- **Madame Mannequin:** a dress form with a birdcage under a feathered hat for a head, measuring-tape arms. **Tailor of Regrets:** a tall stooped figure of unfinished coats, button spectacles, unpicking his own sleeve. **Prima Donna:** a vast crimson opera gown, white porcelain mask, empty music stand.
- **One restored picture per boss,** edited from the accepted one and shown when the Heart Word comes back: the Mannequin's cage open and full of light, waving; the Tailor upright, holding one finished coat; the Prima Donna's mask lowered from a smile, singing.
- **Shijima:** (1) Silent Sovereign enthroned, mouth covered; (2) collar broken, veil torn, tearful, reaching out (second and last phases). **Her old shadow** (Runway) is (1) in code: near-black plum, violet rim light, glowing bells.
- Bosses' portraits when they speak are crops of the same picture, at a recorded spot.

### Places
Focus in the middle third, a calm darker lower half behind the board.
- **Bell Street:** a steep lane of cream shopfronts, striped awnings, strings of bells. **Glass Garden:** a Victorian glasshouse split by a cracked pane, one side warm, one cold and overgrown. **Opera of Silence:** plum velvet, dust sheets, unlit chandeliers. **Throne:** a moonlit stage of closed curtains and hanging silent bells. **Atelier:** a round attic, three-way mirror, a wall of ribbons. **Runway:** a catwalk of light over a lake of stars. **Dream:** floating wardrobes and doors in a violet sky.
- **Before and after:** Bell Street, the Garden and the Opera each have two pictures, one edited from the other: silent (cloth-wrapped bells and haze; cold side bare; dust sheets on) and restored (bells free; both sides in bloom; sheets off, chandeliers lit). After its boss a place crossfades to the restored one, and a few separate bells drawn in code swing in front. The accepted picture of Bell Street already shows free bells in sunshine, so it's the restored one and the silent one is the edit; the Garden and Opera pictures are the silent ones.
- **Title:** scenery only: Suzunari at dawn, with its bell tower and strings of bells, focus in the middle. In front stand the real dress pictures: Kotoha in Rose Fanfare, with Sena and Claire in their starter dresses beside her on wide screens. The social card uses the same composition.
- **Map:** a tall 9:16 hillside for portrait and a 16:9 version made from it. The glasshouse, the opera house and the bell tower stand where the story puts them.

### Story pictures
(1) The bells go quiet over Suzunari. (2) Kotoha finds Botan, first ribbon. (3) Bell Street in the morning, Kotoha and Sena greeting the shopkeepers. (4) Sena and Claire's quarrel in the glass garden, Kotoha between them. (5) The opera house's empty seats, three girls on the stage. (6) Shijima, 19, a hundred years ago, at the door of a dark house. (7) おかえり: the embrace. (8) The ending: all four in a sunrise show.
**Chapter openings, one each:** (9) shop dummies behind a dark window, one turning its head. (10) Two chairs at the garden's tea table, one pushed over. (11) A hundred-year-old programme with a name crossed out, no readable text. (12) The throne seen from behind, silver-lilac hair over the arm.
**Quiet moments,** shown between stages and kept for the photo studio: (13) Kotoha sewing at night by a lamp, Botan asleep. (14) Sena teaching Kotoha to shout off the hilltop. (15) Claire and Sena sharing one umbrella, not looking at each other. (16) All four in the Atelier, Shijima learning the sewing machine.
The girls wear college outfits, except 7 and 8 (Homecoming and the starter dresses; Shijima's Homecoming is first seen in 7). In 6 she wears a plain dark work kimono of a hundred years ago.

## Audio direction
### Voices
- **Casting:** young adult voices, never child-like. mp3_44100_128 (WAV isn't available on this plan).

| | Japanese (approved) | English (first choice) |
|---|---|---|
| Kotoha | Konomi | Jessica |
| Sena | itsuki | Emma |
| Claire | Sakura | Barb |
| Shijima | Honoka | Lou |
| Botan | Kanade | Pixie |

- The five Japanese voices are library voices the person approved. **Add no others without asking:** using a library voice by ID saves it to their ElevenLabs account. Bosses use mature voices already in the account. `tools/audio/allowed-voices.json` enforces it.
- **Parts:** each recorded as a spaced triple in one take ("き。 き。 き。"), stability 0.9, `--language-code ja`, split at the silences, best one kept. The prototype passed: clean clips of 0.2 to 0.4 s. は and へ are written in katakana. If one is unsteady, cut it from a slowly spoken word.
- **Trim with ffmpeg:** to the first sound, 5 ms fade in, 30 ms fade out, one loudness, at most 350 ms (Japanese) or 450 ms (English).
- **Whole words:** recorded as natural shouts, given in kanji (苺, 手紙, 銀河) so reading and accent come out right; 月影 in kana (it can also be read げつえい). Base words get 3 takes, used in turn.
- **Heart Words:** parts by one fixed girl (おはよう Kotoha, ごめんね Sena, ありがとう Claire, おかえり Kotoha); the whole word by all four, staggered 20 to 40 ms, only the girls present playing.
- **Playing:** a new tile cuts the last with a 40 ms fade. Only the chime rises in pitch, never the voice. On release the last part finishes, then the word. Medley words follow each other with a slight overlap. For a nested word only the long one is said; the small one is shown.
- **Whispers (Echo shield):** the girl's own word clip, quieter, through a filter and an echo in code. Tested on a phone speaker: it must stay clear.
- **Count:** the manifest is generated from `data/words`: 151 girl parts (72 Japanese, 79 English) + 34 Heart Word parts, 112 whole words, about 370 story lines, about 60 battle shouts: **about 730 clips.** A Node test fails on any reachable (girl, part, language) without a clip, including after Spill.
- **Checks:** parts by length, loudness and silence, plus a listening page with a button per clip beside its label, for the person. Whole words and lines are checked with a speech recogniser run on this computer, `tools/audio/stt.py` (the ElevenLabs key can't do speech-to-text).

### Packing
Mono mp3, 64 kbps. One file per girl and language for parts, words and shouts (8), one per story chapter and language (10), one for Botan and bosses per language (2): 20 files, each with a JSON index of offsets. Decode only the worn girls' clips in the tiles' language (plus the word of the moment and drafted words) before a stage starts, and only the current scene's lines. Release them on leaving.

### Music
Glittering orchestral pop with bells, no vocals, 60 to 120 s each, crossfaded loops, 13 tracks: title, town, three chapter battles (street: brisk; garden: a troubled waltz; opera: grand and hollow), boss, letter and echo (gentle music box), show, **Atelier** (a light waltz), **Dream Runway** (glamorous, faster), Shijima, ending, and a quiet one for sad scenes. Town, Shijima and ending share instruments and key. In the last phase the music drops to a bare music box, then silence before ただいま.
Music ducks 8 dB under any voice.

### Effects (57)
tile chime (one sample, pitched in code), unpick, cancel, cast, 2-part burst, 3-part attack, medley sting, heal, guard, star hit, moon delay, enemy hit, enemy attack, heavy blow, charge breaking, enemy defeated, hush, tangle, moth hole, spill, shield up, shield break, gauge full, transform, dress twirl, buy, embroidery, level up, door, draft pick, crowd cheer loop, crowd applause, letter solved, miss, menu move, confirm, back, win sting, lose sting, dye splash.
**Bells, in the key of the town music:** a small freed bell (an enemy beaten), one great bell with a long tail (a Heart Word recovered or woven), a hillside of bells ringing together (a place restored, and the ending).
**One for each of the 14 finishing moves,** timed to its landing. Wounds use the enemy attack sound; the cocoon uses the 2-part burst.

## Asset list
| ID | What it is | Made from | Tool, size, quality | Transparent | Priority |
|---|---|---|---|---|---|
| base ×4, dress ×14 | **made** | Kotoha's base; each girl's base | imagegen2 1024×1536, high and xhigh | yes | must |
| botan, enemy ×8, boss ×3 | **made** | the anchor, for style only | imagegen2, high and xhigh | yes | must |
| face ×22 | busts: Kotoha, Sena, Claire 5 each (calm, happy, brave, sad, worried), Shijima 4 (Homecoming: calm, happy, sad, cold), Botan 3; **made** | each girl's base; Homecoming; Botan | imagegen2 1024×1024 high | yes | must |
| cutin ×4 | a wide band from brows to chin, high closed collar, fully clothed, no bare shoulders, ribbons and light; **made** | the calm busts | imagegen2 1536×1024 high | yes | must |
| fx ×24 | heart and satin bow; trumpet; rose bloom; strawberry; layer cake; winged letter; wax-seal heart; feather; great swan; shooting star; lightning; piano-key road; music notes; ringed planet; gear; petals; vine; giant teapot; glass dome; bee; honeycomb; maple leaf; great fan; full moon; (the rest in code: comet, bells, lanterns, curtains, rain, light) | the dress it belongs to, for style and colour | imagegen2 1024 medium | yes | must |
| dyemask ×14 | helper picture per dress, turned into a small mask offline | that dress, aligned | imagegen2 1024×1536 xhigh, then Pillow | mask | should |
| battleface ×8 | each girl hurt, and each cheering, for the battle strip and results | her calm bust | imagegen2 1024×1024 high | yes | should |
| shijima-boss ×2 | enthroned; reaching out | Silent Sovereign; then the first | imagegen2 1024×1536 xhigh | yes | must |
| boss-restored ×3 | see The Hushlings | that boss | imagegen2 1024×1536 xhigh | yes | must |
| item ×18 | accessories | the anchor, for style only | imagegen2 1024 medium, shown at 256 | yes | must |
| botan-anim ×2 | idle and cheer | Botan's master picture | anim8gen, 4 frames | yes | should |
| bg ×10 | seven places, title, tall map; wide map; **first nine made** | the wide map from the tall one | nanogen 2K 16:9 (one 9:16) | no | must |
| bg-pair ×3 | the other state of Bell Street, Garden, Opera | that place | nanogen 2K 16:9 | no | must |
| cg 1 to 12 | story pictures and chapter openings | base sheets, and: 1 the title picture; 2 Botan; 3 and 9 Bell Street; 4 and 10 Garden; 5 and 11 Opera; 12 Throne; 7 and 8 Homecoming and the starter dresses | nanogen 2K 16:9 | no | must |
| cg 13 to 16 | quiet moments | base sheets; 13 Botan, Atelier; 14 title; 15 Garden; 16 Atelier | nanogen 2K 16:9 | no | should |
| ui | tiles, badges, frames, buttons, icons, cocoon, stitches, swinging bells, move icons | – | code | – | must |
| music ×13, sfx ×57 | see above | – | audiogen, mp3 | – | must |
| voice | about 730 clips in 20 packs | – | audiogen, ffmpeg, mono mp3 | – | must |
| icons, social card | app icons; title composition | Rose Fanfare, title | code | – | must |

**Order:** the wide map, then Shijima's boss pair and the restored bosses, the second state of three places, **then** the story pictures (they use the places), effect sprites, accessories, battle faces, dye masks, Botan's animations. Look at each story picture beside its place before accepting it.

## Tech plan
- `game/`: index.html; src/ modules (main, state, save, i18n, audio, input, board, words, battle, letter, echo, show, runway, atelier, story, ui, fx, debug); data/ (words, dresses, enemies, stages, letters, story ja/en, voice indexes). Seeded random per stage. Rules (board, planting, words, battle maths) have no DOM in them, so Node tests and simulated players run the real code.
- A touch speaks in under 30 ms: clips are already AudioBuffers.
- Offline play and updates as gamegen's templates.
- **Debug hook:** state, frames, levels, goToLevel, audioState, sounds, step, buttons, plus `makeable()` (words with paths, usable tiles only), `solve('word' | 'best' | 'plain' | 'answer')`, the seed, shield word, next move and blocked cells, `playFx(name)` (any burst, attack, finishing move, Heart Word, `transform`, `firstTransform`, `twirl`), `dye(dress, main, accent, trim)`, and `setUp({ lang, tileLang, dresses, accessories, level, hp, enemy, enemyHp, move, trick, gauge, heartWord, wordOfMoment, board })`.
- **Simulated players** (`tools/sim.mjs`): every battle, 200 seeds, both languages, with starters and with every dress set available by then: no words, any word, any answering word, longest word, longest answering word, best ribbon with Transform. **Pass if,** with starters at the expected level:
  - every turn has two words (one of 3+ parts) and a word of the answering colour, and no two boards in a row lack a medley;
  - both answering players win at least 95% with 40% HP or more left on average, and the no-word player loses every battle (no "Botan helps");
  - longest-word scores at least 10 points below longest-answering-word on every battle with a Charge or a Heavy hit, and 25 below at bosses 14, 20 and 21;
  - the best ribbon averages at least 40% of the listed casts;
  - the two languages' win rates are within 10 points.
- **Other Node tests:** word table (one kana a tile, equal parts, equal nesting, 6 letters, no づ), the turn order, two-enemy rules, each of the 14 dresses and 18 accessories changing the result of at least one set-up battle, letter boards, echo and finale re-planting, voice manifest, font characters, dye masks (every swatch on every dress leaves each pixel outside the mask unchanged), and a page check that measures every part at 320, 360 and 390 wide against the floors.

## Cut list
In order. Spell effects, finishing moves and outfit changes are never on it.
1. Photo studio stickers. 2. Quiet moments (13 to 16). 3. Battle faces. 4. Botan's animations (move his picture in code). 5. Elite doors (the Lace Ghost still fills boss gaps). 6. Extra takes of base words. 7. Second and third chapter battle themes. 8. The Dye Studio.

## Effort and cost estimate
- **Effort:** 21 stages, 9 to 12 stage runs, 4 playable girls, 14 dresses with a finishing move each, 16 enemy and boss pictures, 13 places and maps, 16 story pictures, 24 effect sprites, 13 songs, 57 effects, about 730 voice clips, 185 story lines in each language. Riskiest: finishing moves at a steady frame rate on phones, single-kana voices, battle balance with bought dresses, clean dye masks around hair and hands.
- **Cost.** Measured prices: imagegen2 1024×1536 high about $0.05, xhigh about $0.09, busts about $0.07; nanogen 2K $0.05.

| What | Estimate |
|---|---|
| Spent so far: pictures and trials, voice prototype | $4.75 |
| Battle faces, Shijima's boss pair, restored bosses, each tried twice | $2 |
| 20 nanogen pictures, tried twice | $2 |
| Accessories, Botan's animations | $2 |
| Effect sprites, 24 at about $0.06, some tried twice | $2 |
| Dye masks, 14 at about $0.09, some tried twice | $2 |
| Music, about 18 minutes at $0.30 | $5.50 |
| Effects, 57 at $0.12 | $7 |
| Voices, about 27,000 characters at $0.10 per 1,000, two takes | $5.50 |
| Retries | $8 |
| **Total** | **about $41**; $5 kept unspent; about $4 of room for what the play-test asks for |

## Definition of done
- [ ] Starts with no errors at every targeted size.
- [ ] Every stage can be completed, in both languages, and the story can be won.
- [ ] No turn without a word, or without an answer to the enemy: 0% in the simulation, after casts and after every trick.
- [ ] The simulated players pass in both languages; no dress is more than 10% stronger in one language.
- [ ] Every letter board is proved solvable in both languages, and says when it no longer fits.
- [ ] Losing and retrying works. The game can always go on, even when played wrong; each row of "What can't be undone" is tried.
- [ ] Every control works with mouse, touch, keyboard and controller; one word with two diagonals is woven on each.
- [ ] Every screen looks finished at every size, in both languages, from the first load. No part is under 12 px, no reading aid under 9 px.
- [ ] Each tile speaks the right part; each word is voiced; captions cover every voice; "Tiles and voices" changes only those. Every stage can be won with sound off.
- [ ] Each of the 14 finishing moves and 4 Heart Words plays, looks like its row in the table, has its sound, and can be sped up; checked one by one with `playFx`, at desktop and phone size, with and without Calmer effects.
- [ ] Transform (full and short), the prologue's first transformation and the Atelier twirl each show the worn dress whole, and can be skipped.
- [ ] Effects hold 60 frames a second on a computer and 45 on an ordinary phone, and nothing flashes more than 3 times a second.
- [ ] Dye Studio: every swatch on every dress leaves face, eyes, hair and hands unchanged (measured against the mask), and is looked at once in a contact sheet. Dyes show everywhere the worn dress is drawn, survive a reload, reset, and never touch tile colours.
- [ ] Every enemy and place visibly gets its colours back, with bells.
- [ ] Every girl reads as one person across her dresses, and every costume keeps the modest rule.
- [ ] Music and sound play after the first press, and mute works.
- [ ] Progress and a run in progress are saved and restored.
- [ ] A full Dream Runway can be won and lost, and never shows a boss or trick before the story does.
- [ ] Report a bug works. Installs as an app and works offline.
