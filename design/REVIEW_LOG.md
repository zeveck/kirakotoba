# Design review log

Two rounds. Each round had a player, a builder, and an art and sound director review the design separately; a refiner then checked and answered every finding.

## Round 1: 30 findings, all fixed

**Player**

- The "always two words" promise fails about half the time
- The words you are hunting for aren't on the screen
- Nine words for an hour gets stale
- Fashion changes the label more than the play
- Several Japanese words are wrong for their slot
- Several English phrases aren't things anyone would shout
- The same dress is much stronger in one language
- Diagonals will misfire on keys and d-pad
- With the sound off, Hush and Echo shields give no clue
- English words will be tiny on phone tiles

**Builder**

- The "re-roll up to 60 times" refill does not deliver two words
- The finale's Heart Words will almost never be on the board, and nothing can end the scene
- Long plain ribbons rival words, and Transform becomes "snake the whole board"
- Echo shields and enemy tricks break the word guarantee
- English words are too small on phone tiles, before the reading aid is added
- About 600 separate voice files make the offline install fragile
- Tile voices: the count is low, two tiles sound identical, and the planned check has no tool
- Letter boards can be generated in both languages, but the rules are missing
- The debug hook can't prove the promises the design makes
- The credit is out of date; the bundled font is fine

**Art and sound**

- Nobody knows what the girls or 14 dresses look like
- The way dresses are made will drift, and copy the first dress into the others
- Pictures the design needs aren't in the asset list
- Tiles voiced one kana at a time won't sound right as planned
- No native Japanese voice, and "one voice per character" is uncast
- The voice list is about half the real number of parts, and its check doesn't exist
- The mascot, enemies and bosses are only names
- Places are one word each, and 16:9 pictures won't suit portrait phones
- Music and effects miss key moments, and voices will fight them
- The image cost isn't tied to a quality level

Main changes: the planting rule replaced random re-rolls (two makeable words on every board, up from 38 to 55%); words always shown beside the board; more words, equal in strength in both languages; a full character and dress bible; every dress made from its girl's base picture; voices recorded as spaced triples.

## Round 2: 30 findings, all fixed

**Player**

- In English, the opening story beat doesn't make sense: すき became "SWEETHEART". *Fixed:* LOVE·THIS, used in the story and inside I·REALLY·LOVE·THIS.
- The turn decision is nearly always "cast the longest word". *Fixed:* Charge, Wound and Heavy hit each need a different answer; damage preview; shows reward changing girl.
- The Transform moment never shows the dress. *Fixed:* the worn dress is revealed from hem to headpiece.
- Kotoha's secret dress is on show from the first battle. *Fixed:* she hides that she made the dresses, and says so in the ending.
- The wardrobe costs far more than the story pays, and accessories have no source. *Fixed:* three free dresses, every payout stated, a source for all 18 accessories.
- The Dream Runway opens early enough to spoil chapters 2 and 3. *Fixed:* only met enemies, taught tricks and beaten bosses appear.
- Echo stages have almost nothing to solve. *Fixed:* hidden strip, words from dresses not owned, chains, hushed tiles.
- Duet and "meanings" would teach learners wrong translations. *Fixed:* both cut: the person said this isn't a language-learning game.
- Claire's shout おどれ can sound like a rough insult. *Fixed:* now ひ·ら·り.
- Transform is taught before the thing that makes it good. *Fixed:* medleys at stage 2, Transform at stage 3.

**Builder**

- A player who never spells a word can beat every boss. *Fixed:* side effects only from spoken words; the no-word player now loses every battle.
- Battles can't be balanced from the numbers given. *Fixed:* level, casts, weak colour, moves and hit size given for every battle.
- Fights with two enemies have no rules. *Fixed:* rules added, with a way to choose the enemy.
- The order of a turn isn't defined, and several rules depend on it. *Fixed:* one 8-step list.
- Transform refills itself, so a good player is transformed most of the time. *Fixed:* no filling during Transform.
- "Colour is ignored" leaves mixed ribbons undefined. *Fixed:* rule 9.
- Hush, holes and shields contradict the planting rule. *Fixed:* limits on blocked tiles and on what may be hushed.
- Medleys are often impossible, including in the stage that teaches them. *Fixed:* possible on 59 to 66% of boards, never missing twice in a row.
- A visiting Heart Word during tricks rewrites the board in front of the player. *Fixed:* visiting limits.
- Some dress and accessory effects do nothing, or have no meaning as written. *Fixed:* reworded, with a test for each dress and accessory.

**Art and sound**

- The Transform cut-ins ask for bare shoulders. *Fixed:* brows to chin, high collar.
- Story pictures are made before the places they show, with no place reference. *Fixed:* places first; a Made from column.
- The town's bells have no sound. *Fixed:* three bell sounds.
- The first transformation is never shown. *Fixed:* the longest version, in the prologue.
- Restored enemies and places have no picture that can show it. *Fixed:* enemies dulled in code; a restored picture per boss; two states for three places.
- Homecoming can't match Silent Sovereign under the "never from another dress" rule. *Fixed:* exception stated.
- Botan has no master design. *Fixed:* his accepted picture is the source.
- The style line would put costumes and jewel eyes on everything. *Fixed:* a shared line plus one extra per kind.
- The title picture is never described. *Fixed:* scenery plus the real dress pictures.
- Three things in play have no planned picture or voice. *Fixed:* all made in code.

## Decision
Stopped after round 2, the number of rounds set. No must-fix or should-fix finding is left open. The design was then read again against the brief's checklist: every item is in it.

Added at the person's request during round 2: spell effects with a finishing move per dress, outfit changes, and the Dye Studio.

Still to prove while building: balance with bought dresses, accessories and drafts; the longer Dream Runway; frame rate of the finishing moves on phones; dye masks around hair and hands; and how it feels to a real player.
