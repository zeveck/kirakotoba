import json
S="Glittering Japanese magical-girl orchestral pop, instrumental, bright bells and glockenspiel, strings, harp, no vocals, steady loopable mix that starts and ends at the same energy with no long fade. "
M=[('title',90,"Sweeping, hopeful theme in D major, 120 bpm, big string melody, sparkling chimes, a sense of a curtain rising."),
('town',90,"Warm, gentle hillside-town morning in D major, 96 bpm, celesta, pizzicato strings, soft hand bells, clarinet melody."),
('battle1',90,"Brisk, playful battle music, 150 bpm, driving drums, plucky strings, piccolo, tambourine, cheeky and determined."),
('battle2',90,"A troubled minor-key waltz for battle, 3/4 time, 165 bpm, swirling strings, harpsichord, elegant and tense."),
('battle3',90,"Grand, hollow opera-house battle music, minor key, 140 bpm, pipe organ, timpani, dramatic strings, distant bells."),
('boss',100,"Intense theatrical boss battle, 160 bpm, minor key, racing strings, brass stabs, electric bass and drums, glittering bells, heroic turn."),
('letter',80,"Calm puzzle music, solo music box with soft harp and warm pad, 80 bpm, dreamy, unhurried, sparse."),
('show',80,"Fashion runway pop, 124 bpm, four-on-the-floor beat, funky bass, sparkling synths, handclaps, strings, glamorous and joyful."),
('atelier',80,"A light, cosy waltz, 3/4 time, 110 bpm, accordion, piano, pizzicato strings, glockenspiel, charming dressmaker's studio."),
('runway',100,"Glamorous fast dream-pop with orchestra, 135 bpm, shimmering arpeggios, disco strings, night sky full of stars."),
('shijima',110,"The lonely queen's battle in D minor, 145 bpm, solemn string melody, cold bells, choir-like pads with no words, sorrow growing into hope."),
('ending',90,"Tender, triumphant ending in D major, 100 bpm, piano opens, full strings and ringing hand bells, tearful joy."),
('quiet',80,"Sad, tender solo piano with soft strings, D minor, 66 bpm, very sparse, for a lonely conversation.")]
print(json.dumps([dict(id=k,ms=s*1000,out=f'.gamegen/candidates/music/{k}.mp3',prompt=S+p) for k,s,p in M]),file=open('.gamegen/jobs_music.json','w'));print(len(M),sum(s for _,s,_ in M)/60,'min')
