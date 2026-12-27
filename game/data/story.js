// Kirakotoba: the whole story script. Data only. Japanese and English are both originals, matched beat by beat, not word by word.
//
// HOW TO PLAY IT
// - `when`: 'start', 'before:N', 'after:N', 'join:sena', 'join:claire', 'ending'. A join scene plays straight after 'before:2' / 'before:8'.
//   'start' runs straight into 'before:1'. 'ending' plays after FINALE.after.
// - `bg` and `music` set the scene. In `lines`, { cg }, { bg }, { music }, { sfx }, { transform } are stage directions.
//   A { cg } covers the place until the next { cg } or { bg }, or the end of the scene. { music: null } means silence.
// - A place with '!' ('bellstreet!', 'garden!', 'opera!') is its restored picture. After its boss, always use the restored one there.
// - Only the girls, Shijima and Botan have a `face`. Bosses use their own picture (the restored one from { sfx: 'bellgreat' } on).
//   The shopkeeper (the old lady with the white apron in picture 03, who sells croquettes) and the narrator have none.
// - Ids are stable: voice files are named after them. Add new lines with new ids; never renumber.
//
// VOICES IN JAPANESE
//   Names in the text: コトハ, セナ, クレア, シジマ, ぼたん. The Hushlings are ダンマリ.
//   コトハ   わたし. Soft, starts sentences and loses them (あの、えっと). Plain with friends (〜だよ、〜かな), です・ます to elders and Shijima. セナちゃん, クレアちゃん.
//   セナ     あたし. Fast, blunt, bright (〜じゃん、〜でしょ、〜だけど). Never polite, never mean. コトハ, クレア.
//   クレア   私 (わたし). です・ます even to friends, dry underneath; no ですわ. コトハさん. Says セナさん while they're quarrelling, セナ once they've made up.
//   シジマ   わたくし. Old-fashioned, few words, です・ます with 〜のね、〜なの to Botan and later to friends. Calls Botan おまえ.
//   ぼたん   ぼく. Small, over a hundred, thinks he's subtle (〜だよ、〜なんだけど). No cute sentence ending.
//   マネキン あたくし. Shop-window grand (〜てよ、〜もの).  仕立て屋: a weary, courteous craftsman (〜ましてね、〜ましょう).
//   プリマドンナ  grand and feminine (〜の、〜わ).  店のおばちゃん: brisk (〜だよ、〜だい、〜ねえ).
//   きらことば is the bell tower's word for words that shine because you mean them.
//
// VOICES IN ENGLISH
//   Kotoha: "um", unfinished sentences, very exact about clothes. Sena: capitals, short sentences, decides things for people. Claire: perfect manners used as a weapon, then as a kindness.
//   Shijima: no contractions until "I'm home". Botan: deadpan. Mannequin: "my dear", posture. Tailor: finishes, sighs, undoes. Prima Donna: exclamation marks. Shopkeeper: "dear", potatoes.
//
// THREADS TO KEEP IF YOU EDIT
//   Pockets (four in every dress: how Sena guesses). "Who made them?" (a06, a13, en). "Keep it down!" (b02, a07, en). Sena's three minutes of silence (a07, en).
//   The kicked chair (b08, a14, fz). Bring a chair (a07, en). What Kotoha can't say to a sleeping Botan (a10) she says to the whole town (en).

export const SCENES = {
  // ── Prologue ──
  p1: { when: 'start', bg: 'bellstreet', music: 'quiet', lines: [
    { cg: '01-silence' },
    { id: 'p1-01', who: 'narrator', ja: 'すずなりの町には、鐘が三百ある。毎朝六時に、みんな鳴る。', en: 'Suzunari has three hundred bells. Every morning at six, all of them ring.' },
    { id: 'p1-02', who: 'narrator', ja: '今朝の六時は、猫の足音が聞こえた。', en: 'This morning, at six, you could hear a cat walking.' },
    { bg: 'bellstreet' },
    { id: 'p1-03', who: 'kotoha', face: 'worried', ja: 'あ、おはよ……。行っちゃった。今の、声に出てたかな？', en: 'Um. Good... oh. She didn\'t even look up. Did I say it out loud?' },
    { id: 'p1-04', who: 'kotoha', face: 'calm', ja: 'だれも、あいさつしない。……ちょっと楽かも。だめだよね、これ。', en: 'Nobody\'s saying hello to anybody. ...It\'s a bit restful, actually. Is that awful?' },
    { bg: 'atelier' },
    { sfx: 'heavyblow' },
    { id: 'p1-05', who: 'kotoha', face: 'worried', ja: '今、屋根に何か落ちた。……「いたっ」って言った。', en: 'Something fell on the roof. Something on the roof said "ow."' },
    { cg: '02-botan' },
    { music: 'atelier' },
    { id: 'p1-06', who: 'botan', face: 'happy', ja: '言ったよ。気づいてくれてどうも。そのリボン、ぼくに？', en: 'I did say "ow." Thank you for noticing. Is that ribbon for me?' },
    { id: 'p1-07', who: 'kotoha', face: 'happy', ja: '針山？ ハリネズミ？ ……しゃべってる！', en: 'A pincushion? A hedgehog? A... you\'re talking!' },
    { id: 'p1-08', who: 'botan', face: 'calm', ja: 'ぼくは、ぼたん。塔の鐘がとられて、ついでにぼくも落とされたんだ。', en: 'I\'m Botan, from the bell tower. The bells got taken, and I got dropped.' },
    { id: 'p1-09', who: 'botan', face: 'happy', ja: 'それより、その布の下は何？ ものすごいフリルなんだけど！', en: 'Never mind me. What\'s that under the sheet? It\'s enormous!' },
    { id: 'p1-10', who: 'kotoha', face: 'worried', ja: 'わ、わたしが縫ったの。だれにも言わないで。……やりすぎだから。', en: 'I, um, made it. Please don\'t tell anyone. It\'s much too much.' },
    { id: 'p1-11', who: 'botan', face: 'happy', ja: 'やりすぎ、大いにけっこう。ぼくなんて全身フリルだよ。', en: 'Much too much is my favourite amount. Look at me. I\'m all ruffle.' },
  ] },
  p2: { when: 'before:1', bg: 'atelier', music: 'battle1', lines: [
    { id: 'p2-01', who: 'botan', face: 'worried', ja: 'ふりむかないで。モスリンだ。坂の上から、ずっと追ってきたんだ。', en: 'Don\'t turn round. It\'s a Mothling. It\'s chased me all the way down the hill.' },
    { id: 'p2-02', who: 'kotoha', face: 'worried', ja: '……ぼたんじゃなくて、ドレスを見てるよ。', en: 'It isn\'t looking at you, though. It\'s looking at the dress.' },
    { id: 'p2-03', who: 'botan', face: 'calm', ja: '布を食べるんだよ、あいつ。やりすぎなら、ちょうど減るね。', en: 'Moths do eat cloth. Well, you said it was too much. Soon it\'ll be less.' },
    { id: 'p2-04', who: 'kotoha', face: 'sad', ja: 'だめ。それは、だめ。……ひと冬かけて、縫ったの。', en: 'No. Not that one. That one took me all winter.' },
    { id: 'p2-05', who: 'botan', face: 'calm', ja: 'ぼくじゃなく、ドレスに言って。本気で言えば光るよ。「きらことば」だ。', en: 'Tell the dress, not me. Words shine when you mean them. That\'s kirakotoba.' },
    { id: 'p2-06', who: 'kotoha', face: 'worried', ja: 'む、むり。だって、その……す……す……。', en: 'I can\'t. It\'s only... I just... I l... I lo...' },
    { id: 'p2-07', who: 'kotoha', face: 'brave', ja: 'すき！ フリルも、リボンも、ぜんぶ、すき！', en: 'I love it! Every bow! Every silly frill! I LOVE THIS!' },
    { transform: 'kotoha' },
    { id: 'p2-08', who: 'botan', face: 'happy', ja: 'ドレスが答えた！ ほら、あいつ、糸にくるまったよ。もう一回、大きく！', en: 'It answered! And look, the moth\'s wrapped itself up. Say it again, louder!' },
  ] },
  p3: { when: 'after:1', bg: 'atelier', music: 'atelier', lines: [
    { sfx: 'bellsmall' },
    { id: 'p3-01', who: 'kotoha', face: 'happy', ja: 'この子、レースの敷物だったんだ。ボタンの目、かわいい。', en: 'It\'s a doily. It\'s a dear little doily with button eyes.' },
    { id: 'p3-02', who: 'botan', face: 'calm', ja: '忘れられたものに、とられた声が縫いこんである。「ダンマリ」だよ。', en: 'A Hushling. A forgotten thing, with somebody\'s stolen voice sewn up inside.' },
    { id: 'p3-03', who: 'kotoha', face: 'sad', ja: 'だれが、そんなことを？', en: 'Who would do that to it?' },
    { id: 'p3-04', who: 'botan', face: 'worried', ja: 'さ、さあ？ ぜんぜん知らない。あっ、ボタン落ちてる！', en: 'Who? No idea. None at all. Oh look, a button!' },
    { id: 'p3-05', who: 'kotoha', face: 'brave', ja: '鐘さがし、手伝うよ。こっそり。……何かの、うしろから。', en: 'I\'ll help you find the bells. Quietly. From behind something.' },
  ] },
  // ── Chapter 1: The Morning That Lost Its Voice ──
  b02: { when: 'before:2', bg: 'bellstreet', music: 'quiet', lines: [
    { cg: '09-dummies' },
    { id: 'b02-01', who: 'narrator', ja: 'お店のならぶ坂道のはずれ。この窓をのぞく人は、もう何年もいない。', en: 'At the bottom of Bell Street is a window nobody has looked in for years.' },
    { id: 'b02-02', who: 'narrator', ja: 'だから、首がひとつ動いたことにも、だれも気づかなかった。', en: 'So nobody noticed which of them turned its head.' },
    { bg: 'bellstreet' },
    { music: 'town' },
    { id: 'b02-03', who: 'sena', face: 'happy', ja: 'みなさーん！ 日曜、ライブやりまーす！ タダでーす！', en: 'HELLO, BELL STREET! Concert on Sunday! It\'s free! There might be biscuits!' },
    { id: 'b02-04', who: 'sena', face: 'sad', ja: '……無反応。いつもなら「うるさいよ」って言われるのに。', en: 'Nothing. Not even "keep it down." They always say "keep it down."' },
    { id: 'b02-05', who: 'sena', face: 'happy', ja: 'あっ、同じクラスの！ コトハでしょ、指ぬきしたままお弁当食べてる子！', en: 'Hey, you\'re in my class! Kotoha! You eat lunch with a thimble on!' },
    { id: 'b02-06', who: 'kotoha', face: 'worried', ja: 'えっと、わたし、今から帰るところで……。', en: 'I was just, um, going home.' },
    { id: 'b02-07', who: 'sena', face: 'happy', ja: 'ちょうどいい、同じ方向！ はい、ポスター持って！', en: 'Perfect, so are my posters. Here, hold four hundred of them.' },
  ] },
  js: { when: 'join:sena', bg: 'bellstreet', music: 'battle1', lines: [
    { id: 'js-01', who: 'sena', face: 'worried', ja: '何あれ。ていうか、あたしのポスター食べてるんだけど！', en: 'What is that? And why is it eating my poster?' },
    { id: 'js-02', who: 'kotoha', face: 'worried', ja: 'ぼたん、ぼたん。うちの青いドレス、鍵盤の。……あの子に、合うかも。', en: 'Psst, Botan. The blue one at home, with the piano keys? It might fit her.' },
    { id: 'js-03', who: 'botan', face: 'happy', ja: 'そこのポスターの子！ いちばん本気のこと、大声で言って！', en: 'You there, with the posters! Say the truest thing you\'ve got! Loudly!' },
    { id: 'js-04', who: 'sena', face: 'brave', ja: '大声？ 得意！ あたしの歌、この坂の上まで届かせたーい！', en: 'Loudly? Easy! I want the whole hill to hear me SING!' },
    { transform: 'sena' },
    { id: 'js-05', who: 'sena', face: 'happy', ja: 'うそ、ぴったり！ かっこいい！ しかもポケットついてる！', en: 'It\'s gorgeous! It fits! It\'s got POCKETS!' },
    { id: 'js-06', who: 'kotoha', face: 'worried', ja: '四つあるよ。……い、今、数えたの。ぱっと。', en: 'It has four. I... counted. Just now. Very quickly.' },
  ] },
  a02: { when: 'after:2', bg: 'bellstreet', music: 'town', lines: [
    { id: 'a02-01', who: 'sena', face: 'calm', ja: 'しゃべる針山に、魔法のドレスに、敷物の蛾。コトハ、平気なの？', en: 'A talking pincushion, a magic dress, a moth made of doily. And you\'re fine with this?' },
    { id: 'a02-02', who: 'kotoha', face: 'calm', ja: 'どう切り出せばいいか、わからなくて……。', en: 'I didn\'t know how to bring it up.' },
    { id: 'a02-03', who: 'sena', face: 'happy', ja: 'よし、友だちになろう。はい、なった。早いでしょ。', en: 'Right, we\'re friends now. I\'ve decided. It\'s quicker this way.' },
  ] },
  b03: { when: 'before:3', bg: 'bellstreet', music: 'town', lines: [
    { id: 'b03-01', who: 'sena', face: 'sad', ja: 'コロッケ屋のおばちゃん、「熱いよ」も言ってくれないの。やけどした。', en: 'The croquette lady didn\'t even say, "Careful, it\'s hot." It was very hot.' },
  ] },
  a03: { when: 'after:3', bg: 'bellstreet', music: 'town', lines: [
    { id: 'a03-01', who: 'sena', face: 'happy', ja: '叫んだね！ 道のまんなかで！ 人がいるのに！', en: 'You yelled! In the middle of the street! With people in it!' },
    { id: 'a03-02', who: 'kotoha', face: 'worried', ja: '言わないで……。気づかないようにしてたのに。', en: 'Please don\'t tell me that. I was managing not to notice.' },
  ] },
  a04: { when: 'after:4', bg: 'bellstreet', music: 'letter', lines: [
    { id: 'a04-01', who: 'kotoha', face: 'calm', ja: '「小さいころ、窓のあなたに毎朝手をふりました」。この手紙……だれあて？', en: '"When I was little, I waved at your window every morning." Who\'s this letter to?' },
  ] },
  a05: { when: 'after:5', bg: 'bellstreet', music: 'town', lines: [
    { cg: '14-shout' },
    { id: 'a05-01', who: 'sena', face: 'happy', ja: '特訓！ ふだん言えないことを、海に向かって叫ぶ！ お手本ね！', en: 'Shouting practice! Pick a thing you\'d never dare say, and tell the sea! Like this!' },
    { id: 'a05-02', who: 'sena', face: 'brave', ja: 'ライブ来てよー！ だれも来なかったら、泣くぞー！', en: 'COME TO MY CONCERT! IF NOBODY COMES I\'LL CRY!' },
    { id: 'a05-03', who: 'kotoha', face: 'brave', ja: 'ドレスにはー！ ぜんぶー！ ポケットをつけるべきですー！', en: 'EVERY DRESS! SHOULD HAVE! POCKETS!' },
    { id: 'a05-04', who: 'sena', face: 'calm', ja: '……それ、ふだん言えないことなんだ？', en: '...That\'s the thing you\'d never dare say?' },
    { id: 'a05-05', who: 'kotoha', face: 'happy', ja: '何年も、がまんしてたの。', en: 'I\'ve been holding it in for years.' },
  ] },
  b06: { when: 'before:6', bg: 'runway', music: 'show', lines: [
    { id: 'b06-01', who: 'sena', face: 'happy', ja: 'あいさつがだめなら、ショーだ！ 「わあ」くらいは出るでしょ！', en: 'If they won\'t say hello, we\'ll put on a show! Somebody\'s bound to go "ooh"!' },
  ] },
  a06: { when: 'after:6', bg: 'runway', music: 'show', lines: [
    { sfx: 'applause' },
    { id: 'a06-01', who: 'shopkeeper', ja: 'まあ、きれいだこと！ そのドレス、だれが仕立てたんだい？', en: 'Oh, my! Look at that hem! Who makes your dresses, girls?' },
    { id: 'a06-02', who: 'sena', face: 'happy', ja: 'しゃべった！ おばちゃんがしゃべった！ ……で、だれなの？', en: 'She talked! The croquette lady talked! ...Good question, though. Who does?' },
    { id: 'a06-03', who: 'kotoha', face: 'worried', ja: 'えっ、あの、コロッケ！ 今日は、じゃがいものですか！？', en: 'Um! Croquettes! Are they, um, potato today?' },
    { id: 'a06-04', who: 'shopkeeper', ja: 'うちは毎日じゃがいもだよ。', en: 'They\'re always potato, dear.' },
  ] },
  b07: { when: 'before:7', bg: 'bellstreet', music: 'boss', lines: [
    { id: 'b07-01', who: 'mannequin', ja: 'あの窓に立って四十年。帽子を選びまちがえた日など、一日もなくてよ。', en: 'Forty years I have stood in that window, and never once in the wrong hat.' },
    { id: 'b07-02', who: 'mannequin', ja: '毎朝、みなさまが「おはよう」と。……ある朝から、ぱったり。', en: 'Every morning, the whole street wished me good morning. And then, one morning, it didn\'t.' },
    { id: 'b07-03', who: 'sena', face: 'worried', ja: 'それで、とったの？ みんなの「おはよう」を？', en: 'So you took everybody\'s good mornings?' },
    { id: 'b07-04', who: 'mannequin', ja: 'あたくしに使わないのなら、いらないでしょう？', en: 'Nobody was using it on me.' },
    { id: 'b07-05', who: 'kotoha', face: 'sad', ja: '毎日、あの窓の前を通ってるのに……。わたし、下ばっかり見てた。', en: 'I walk past that window every day. I\'ve only ever looked at my shoes.' },
    { id: 'b07-06', who: 'kotoha', face: 'brave', ja: 'あの、手紙！ あなたあてです！ 毎朝、手をふってた子から！', en: 'The letter! It\'s for you! There was a little girl who used to wave!' },
    { id: 'b07-07', who: 'mannequin', ja: '子どもは大きくなるものよ。そして、電話ばかり見るの。', en: 'Little girls grow up, dear. They get telephones.' },
  ] },
  a07: { when: 'after:7', bg: 'bellstreet', music: 'quiet', lines: [
    { id: 'a07-01', who: 'kotoha', face: 'worried', ja: '人が、いっぱい……。みんな、こっち見てる……。', en: 'There are so many people. They\'re all looking this way.' },
    { id: 'a07-02', who: 'sena', face: 'calm', ja: 'あたし、となりで黙ってる。三分はいける。', en: 'I\'ll stand right here and not say a word. I can do three minutes.' },
    { id: 'a07-03', who: 'kotoha', face: 'brave', ja: 'マダム、おはようございます！ その……帽子、すてきです！', en: 'Good morning to you, Madame! It\'s a... it\'s a really wonderful hat!' },
    { sfx: 'bellgreat' },
    { id: 'a07-04', who: 'mannequin', ja: '……おはよう、お嬢さん。お顔を上げて。そう、よく見えてよ。', en: 'Good morning, my dear. Chin up. There. What a nice face to keep hidden.' },
    { bg: 'bellstreet!' },
    { sfx: 'bellhill' },
    { music: 'town' },
    { cg: '03-morning' },
    { id: 'a07-05', who: 'shopkeeper', ja: 'おはよう、おはよう！ 言いそびれたぶん、たまってたんだよ！', en: 'Good morning! Good morning! Ooh, I\'ve got days of them saved up!' },
    { id: 'a07-06', who: 'kotoha', face: 'happy', ja: 'おはようございます。一年前から毎朝通ってる、コトハです……。', en: 'Good morning. I\'m Kotoha. I\'ve, um, walked past you every day for a year.' },
    { id: 'a07-07', who: 'sena', face: 'brave', ja: '日曜！ ライブ！ いす持ってきてー！', en: 'SUNDAY! CONCERT! BRING A CHAIR!' },
    { id: 'a07-08', who: 'shopkeeper', ja: 'うるさいよ！', en: 'Keep it down!' },
    { id: 'a07-09', who: 'sena', face: 'happy', ja: 'これこれ！ これが聞きたかったの！', en: 'Oh, I\'ve missed that!' },
    { id: 'a07-10', who: 'kotoha', face: 'happy', ja: 'わたし、ずっと帰るところだったのに……忘れてた。', en: 'I was on my way home, days ago. I keep forgetting to go.' },
    { id: 'a07-11', who: 'botan', face: 'calm', ja: '次は坂の上だ。あの温室、半分だけ冷えてるんだよ。', en: 'Next stop\'s further up. There\'s a glasshouse, and half of it\'s gone cold.' },
  ] },
  // ── Chapter 2: The Quarrel at the Glass Garden ──
  b08: { when: 'before:8', bg: 'garden', music: 'quiet', lines: [
    { cg: '10-chairs' },
    { id: 'b08-01', who: 'kotoha', face: 'worried', ja: 'お茶、まだこぼれてる。ついさっきまで、だれかいたんだ。', en: 'The tea\'s still dripping. Somebody only just left.' },
    { id: 'b08-02', who: 'sena', face: 'sad', ja: 'クレアだ。あたしが来るの、聞こえたんだと思う。', en: 'Claire. She\'ll have heard me coming.' },
    { id: 'b08-03', who: 'botan', face: 'calm', ja: 'うん。港まで聞こえたと思うよ。', en: 'They\'ll have heard you coming at the harbour.' },
    { cg: '04-quarrel' },
    { id: 'b08-04', who: 'claire', face: 'calm', ja: 'コトハさん、おはようございます。おひとりで、ようこそ。', en: 'Good morning, Kotoha. How kind of you to come. All by yourself.' },
    { id: 'b08-05', who: 'sena', face: 'worried', ja: 'ガーデンショーに行けなかったのは、練習のせい！ いつまで怒ってんの？', en: 'I only missed your opening because rehearsal ran late! How long are you going to sulk?' },
    { id: 'b08-06', who: 'claire', face: 'calm', ja: '怒っていません。気にしていないと、言ったはずです。', en: 'I\'m not angry. I said it was fine, so it\'s fine.' },
    { id: 'b08-07', who: 'kotoha', face: 'worried', ja: 'ま、まあまあ！ たいしたことじゃないし、ね？ お茶にしよう？', en: 'It\'s, um, it\'s nothing, right? It was only one garden show! Shall we have tea?' },
    { id: 'b08-08', who: 'claire', face: 'sad', ja: '……たいしたことじゃない。ええ。そうですね。', en: 'Only one garden show. Yes. I suppose it was.' },
    { sfx: 'hush' },
  ] },
  jc: { when: 'join:claire', bg: 'garden', music: 'battle2', lines: [
    { id: 'jc-01', who: 'botan', face: 'worried', ja: '霜が広がってる！ 花壇にヘビ！ いや、マフラー！ いや、両方！', en: 'The frost\'s spreading! There\'s a snake in the flowers! It\'s a scarf! It\'s both!' },
    { id: 'jc-02', who: 'claire', face: 'brave', ja: '私の苗木に、さわらないで！ 夜どおし、そばにいた子たちなんです！', en: 'Get away from my seedlings! I sat up all night with every one of them!' },
    { transform: 'claire' },
    { id: 'jc-03', who: 'claire', face: 'calm', ja: 'ポットの帽子……。それに、寸法がぴったり。ふしぎですね。', en: 'A teapot lid for a hat. And it fits me to the inch. How very odd.' },
    { id: 'jc-04', who: 'kotoha', face: 'worried', ja: 'ま、魔法って、採寸がうまいんだね……。', en: 'Magic must be... really good at measuring.' },
  ] },
  a08: { when: 'after:8', bg: 'garden', music: 'town', lines: [
    { id: 'a08-01', who: 'sena', face: 'calm', ja: 'コトハ、クレアに「さっきは助かった」って伝えて。', en: 'Kotoha, tell Claire that was a really good block.' },
    { id: 'a08-02', who: 'kotoha', face: 'worried', ja: '……すぐそこに、いるよ？', en: 'She\'s right there.' },
    { id: 'a08-03', who: 'claire', face: 'calm', ja: 'コトハさん。「聞こえました」と、お伝えください。', en: 'Kotoha, do tell her that I heard.' },
  ] },
  a09: { when: 'after:9', bg: 'garden', music: 'quiet', lines: [
    { id: 'a09-01', who: 'claire', face: 'sad', ja: '今の、セナさんの笑い声です。二人で、この屋根を直した日の。', en: 'That last one was Sena laughing. From the day we mended this roof together.' },
  ] },
  a10: { when: 'after:10', bg: 'atelier', music: 'atelier', lines: [
    { cg: '13-sewing' },
    { id: 'a10-01', who: 'kotoha', face: 'calm', ja: 'あと一針で寝よう。……あと一針。', en: 'One more seam, then bed. ...One more after that.' },
    { id: 'a10-02', who: 'kotoha', face: 'happy', ja: 'これ、わたしが作ったの。……言えた。ぼたん、寝てるけど。', en: 'I made this. ...See, I can say it. You\'re asleep, but I can say it.' },
    { id: 'a10-03', who: 'botan', face: 'calm', ja: '……むにゃ。ポケット、つけてね……。', en: 'Mm... put pockets in it...' },
  ] },
  a11: { when: 'after:11', bg: 'garden', music: 'letter', lines: [
    { id: 'a11-01', who: 'kotoha', face: 'calm', ja: '「窓ぎわの席、とってあります」。……セナちゃんへの招待状だ。', en: '"I\'ve saved you the chair by the window." This is Sena\'s invitation.' },
    { id: 'a11-02', who: 'claire', face: 'calm', ja: '遅くまで、とっておきました。あの人には、内緒にしてくださいね。', en: 'I kept it for her until quite late. Please don\'t tell her that.' },
    { id: 'a11-03', who: 'kotoha', face: 'worried', ja: '……うん。言わない。', en: 'Oh. Okay. I won\'t.' },
  ] },
  a12: { when: 'after:12', bg: 'garden', music: 'quiet', lines: [
    { cg: '15-umbrella' },
    { id: 'a12-01', who: 'botan', face: 'calm', ja: '割れた屋根から雨がざあざあ。傘は一本。十分間、二人とも無言。', en: 'Rain through the broken roof. One umbrella. Ten minutes, and not a word.' },
    { id: 'a12-02', who: 'kotoha', face: 'calm', ja: 'セナちゃん、腕がふるえてる。……でも、下ろさないね。', en: 'Sena\'s arm is shaking. She won\'t put it down, though.' },
    { id: 'a12-03', who: 'botan', face: 'calm', ja: 'クレアは葉っぱを見てるふり。さっきから、同じ葉っぱだよ。', en: 'Claire\'s pretending to look at a leaf. It\'s been the same leaf the whole time.' },
    { id: 'a12-04', who: 'kotoha', face: 'sad', ja: 'わたし、言わなきゃいけないこと、あるのに。……あした、言おう。', en: 'There\'s something I ought to tell them. ...I\'ll do it tomorrow.' },
  ] },
  a13: { when: 'after:13', bg: 'runway', music: 'show', lines: [
    { sfx: 'applause' },
    { id: 'a13-01', who: 'shopkeeper', ja: 'またすてきなドレスだねえ！ 作った人、まだ教えてもらってないよ？', en: 'Those dresses again! You never did tell me who makes them!' },
    { id: 'a13-02', who: 'kotoha', face: 'worried', ja: 'あ、あの、それは、その……。', en: 'Oh. Well. They\'re, um. They...' },
    { id: 'a13-03', who: 'sena', face: 'brave', ja: '企業秘密！ それよりあたしの新曲聞く？ 四十分あるよ！', en: 'Trade secret! Hey, want to hear my new song? It\'s forty minutes long!' },
    { id: 'a13-04', who: 'shopkeeper', ja: 'おや、もうこんな時間だ。', en: 'Goodness, is that the time?' },
    { id: 'a13-05', who: 'sena', face: 'calm', ja: 'どのドレスも、ポケット四つ。……ま、言いたくなったらでいいよ。', en: 'Four pockets in every single dress. ...Whenever you feel like it, Kotoha. No rush.' },
  ] },
  b14: { when: 'before:14', bg: 'garden', music: 'boss', lines: [
    { id: 'b14-01', who: 'tailor', ja: 'よし、完成。……いや、このえりが。やはり、ほどきましょう。', en: 'There. Finished. A fine coat. ...No. That collar. Out it all comes.' },
    { id: 'b14-02', who: 'claire', face: 'worried', ja: 'その一着、いつから縫っていらっしゃるの？', en: 'How long have you been making that one?' },
    { id: 'b14-03', who: 'tailor', ja: '春からです。どの春だったかも、ほどいてしまいましてね。', en: 'Since the spring. I\'m afraid I\'ve unpicked which spring.' },
    { id: 'b14-04', who: 'tailor', ja: '謝るのは、およしなさい。きっと失敗する。あしたにしましょう、あした。', en: 'Don\'t apologise, miss. You\'d only get it wrong. Leave it until tomorrow. I always do.' },
    { id: 'b14-05', who: 'sena', face: 'worried', ja: '……それ、あたしが毎晩思ってることだ。', en: 'That\'s... what I tell myself every night.' },
    { id: 'b14-06', who: 'tailor', ja: 'おや、この縫い目。夜なべの、楽しい針だ。縫ったのは、そこの――', en: 'What a hem! Sewn at night, and happily. Why, the hand that made this is right—' },
    { id: 'b14-07', who: 'kotoha', face: 'brave', ja: 'た、戦いましょう！ 今すぐ！ はい、はじめ！', en: 'FIGHT! We should fight! Now! Everybody ready? Go!' },
  ] },
  a14: { when: 'after:14', bg: 'garden', music: 'quiet', lines: [
    { id: 'a14-01', who: 'sena', face: 'sad', ja: '練習、のびてない。……忘れてた。クレアの大事な日なのに、忘れてた。', en: 'Rehearsal didn\'t run late. I forgot. It was your big day, and I forgot.' },
    { id: 'a14-02', who: 'sena', face: 'sad', ja: 'ごめんね、クレア。「でも」は、なし。それだけ。', en: 'I\'m sorry, my friend. That\'s all of it. There isn\'t a "but."' },
    { id: 'a14-03', who: 'claire', face: 'sad', ja: '気にしてないなんて、うそです。灯りが消えるまで、待ってました。', en: 'I said I didn\'t mind. I did mind. I waited until the lamps went out.' },
    { id: 'a14-04', who: 'claire', face: 'worried', ja: 'それから、あなたのいすを蹴りました。……二回。ごめんね、セナ。', en: 'And then I kicked your chair over. Twice. I\'m sorry too.' },
    { id: 'a14-05', who: 'sena', face: 'happy', ja: 'クレアが！？ 蹴った！？ なんでそれも見のがすかな、あたし！', en: 'You? KICKED something? I can\'t believe I missed that as well!' },
    { sfx: 'bellgreat' },
    { bg: 'garden!' },
    { sfx: 'bellhill' },
    { music: 'town' },
    { id: 'a14-06', who: 'kotoha', face: 'sad', ja: '席のこと、知ってたの。なのに、もめるのがこわくて、黙ってた。', en: 'I knew about the chair she saved. I kept quiet, because I was scared you\'d shout.' },
    { id: 'a14-07', who: 'claire', face: 'happy', ja: '次は言ってください。けんかしても、ケーキは食べられますから。', en: 'Next time, tell us. We can shout and still have cake afterwards.' },
    { id: 'a14-08', who: 'tailor', ja: 'えりが曲がっている。……このままにしましょう。ええ、完成です。', en: 'The collar\'s crooked. ...I believe I\'ll leave it. There. One coat.' },
    { id: 'a14-09', who: 'botan', face: 'worried', ja: '残るは、歌劇場か。……できれば、行きたくなかったな。', en: 'That leaves the opera house. I was sort of hoping it wouldn\'t.' },
  ] },
  // ── Chapter 3: The Opera of Silence ──
  b15: { when: 'before:15', bg: 'opera', music: 'quiet', lines: [
    { cg: '11-programme' },
    { id: 'b15-01', who: 'claire', face: 'calm', ja: '百年前のプログラムです。四隅に花。中に、名前が四つ。', en: 'A programme, a hundred years old. Four flowers outside, four names inside.' },
    { id: 'b15-02', who: 'claire', face: 'worried', ja: '四つめは、花も名前も消されています。「衣装……シジマ」。', en: 'The fourth flower\'s crossed out, and so is the name. "Costumes by... Shijima."' },
    { id: 'b15-03', who: 'kotoha', face: 'sad', ja: '衣装を作った人なのに。……だれが、消したんだろう。', en: 'She made all the costumes. Who\'d cross out the person who made the costumes?' },
    { id: 'b15-04', who: 'botan', face: 'worried', ja: 'さ、さあね！ 昔のことだし！ あっち見よう、あっち！', en: 'Couldn\'t say! Very old ink! Shall we go and look at a different chair?' },
    { bg: 'opera' },
    { music: 'battle3' },
    { id: 'b15-05', who: 'sena', face: 'worried', ja: 'ぼたん、針、ぜんぶ逆立ってるよ。', en: 'Botan, all your pins are standing on end.' },
    { id: 'b15-06', who: 'botan', face: 'worried', ja: '静電気だよ！ ニャンコのせい！ ほら、うしろ！', en: 'That\'s static! It\'s because of the cat! What cat? THAT cat!' },
  ] },
  a15: { when: 'after:15', bg: 'opera', music: 'town', lines: [
    { id: 'a15-01', who: 'sena', face: 'happy', ja: 'あたしの靴下！ 片方だけ消えると思ったら、ここにいたのか！', en: 'My sock! So this is where the other one goes!' },
  ] },
  a16: { when: 'after:16', bg: 'opera', music: 'letter', lines: [
    { id: 'a16-01', who: 'sena', face: 'sad', ja: '「帰り道、ずっとあなたの歌を口ずさみました」。……出してあげてよ、これ！', en: '"I hummed your song all the way home." Fan mail! Why didn\'t they post it?' },
  ] },
  a17: { when: 'after:17', bg: 'opera', music: 'quiet', lines: [
    { id: 'a17-01', who: 'sena', face: 'worried', ja: 'ねえ。さっきの騎士、ぼたんにおじぎしたよね。', en: 'Botan. That knight just bowed to you.' },
    { id: 'a17-02', who: 'botan', face: 'worried', ja: '……昔なじみ、だから。ぼく、シジマの針山だったんだ。', en: 'We used to share a shelf. I was... I was Shijima\'s pincushion.' },
    { id: 'a17-03', who: 'botan', face: 'worried', ja: '鐘をとったのも、シジマ。……言ったら、きらわれると思って。', en: 'She\'s the one who took the bells. I thought if I told you, you\'d hate me.' },
    { id: 'a17-04', who: 'kotoha', face: 'calm', ja: '言えないことくらい、だれにもあるよ。おいで。……いたっ。', en: 'Everybody\'s got something they can\'t say. Come here. ...Ow.' },
  ] },
  a18: { when: 'after:18', bg: 'opera', music: 'quiet', lines: [
    { id: 'a18-01', who: 'claire', face: 'sad', ja: '最後の晩の、客席の声です。……みんな、コートの話ばかり。', en: 'That\'s the last night\'s audience. They\'re all just talking about their coats.' },
    { id: 'a18-02', who: 'botan', face: 'worried', ja: 'シジマは舞台のそでで聞いてた。それから、自分で名前を消したんだ。', en: 'Shijima was listening in the wings. Then she crossed out her own name.' },
  ] },
  b19: { when: 'before:19', bg: 'opera', music: 'battle3', lines: [
    { id: 'b19-01', who: 'sena', face: 'worried', ja: '今さ、シャンデリア、羽ばたかなかった？', en: 'Did that chandelier just flap?' },
  ] },
  a19: { when: 'after:19', bg: 'opera', music: 'quiet', lines: [
    { cg: '05-stage' },
    { id: 'a19-01', who: 'claire', face: 'calm', ja: '二千席、ぜんぶ空っぽ。自分の靴音しか聞こえませんね。', en: 'Two thousand empty seats. All I can hear is my own shoes.' },
    { id: 'a19-02', who: 'kotoha', face: 'calm', ja: '前のわたしなら、あの布の下にかくれてたと思う。', en: 'I\'d have been under one of those dust sheets, once.' },
    { id: 'a19-03', who: 'sena', face: 'happy', ja: '今でもいいよ。三人ならんで、かくれよう。', en: 'You still can. Budge up, though. We\'re coming too.' },
  ] },
  b20: { when: 'before:20', bg: 'opera', music: 'boss', lines: [
    { id: 'b20-01', who: 'primadonna', ja: '拍手を！ もっと！ ……なぜ、三人ぶんしか聞こえないの？', en: 'Applause! More! ...Why can I only hear three of you?' },
    { id: 'b20-02', who: 'sena', face: 'happy', ja: 'じゃあ、一曲歌ってよ！', en: 'Sing us something, then!' },
    { id: 'b20-03', who: 'primadonna', ja: 'それが……出だしの息つぎしか、思い出せないの。', en: 'I... It began with a breath. I do remember the breath.' },
    { id: 'b20-04', who: 'primadonna', ja: 'かまわないわ、先に拍手を！ そうすれば、きっと思い出す！', en: 'No matter! You clap first, and I\'m sure the rest will come!' },
  ] },
  a20: { when: 'after:20', bg: 'opera', music: 'quiet', lines: [
    { id: 'a20-01', who: 'sena', face: 'calm', ja: '拍手より、これ。うちのばあちゃんの鼻歌、あなたの歌だよ。ありがとう。', en: 'My gran hums your song when she washes up. It\'s why I sing. Thank you.' },
    { id: 'a20-02', who: 'claire', face: 'calm', ja: 'うちの花のカード、全部とっておいてくれたんですね。ありがとう。', en: 'You kept every card that came with our flowers. Every single one. Thank you.' },
    { id: 'a20-03', who: 'kotoha', face: 'calm', ja: '百年も、きれいに着てくれて……ありがとうございます。', en: 'A hundred years, and you never once let that hem drag. Thank you.' },
    { id: 'a20-04', who: 'primadonna', ja: 'なんて小さな声。……なのに、いちばん後ろの席まで届いたわ。', en: 'So quiet, for an ovation. And it carried all the way to the back row.' },
    { sfx: 'bellgreat' },
    { bg: 'opera!' },
    { sfx: 'bellhill' },
    { id: 'a20-05', who: 'primadonna', ja: 'そう……息をついで、低く始まるのよ。みんな、座って。歌うわ。', en: 'A breath, and then... it starts low. Of course it does. Sit, everyone. Sit!' },
    { cg: '06-shijima' },
    { id: 'a20-06', who: 'botan', face: 'calm', ja: 'これが、十九のシジマ。百年前だよ。ぼくは、その包みの中。', en: 'This is Shijima at nineteen, a hundred years ago. I\'m in the bundle, with the thread.' },
    { id: 'a20-07', who: 'botan', face: 'worried', ja: '毎晩、戸をあけて「ただいま」って言うんだ。返事は、一度もなかった。', en: 'Every evening she opened that door and said she was home. Nobody ever answered.' },
    { id: 'a20-08', who: 'botan', face: 'worried', ja: 'ぼくが返せばよかった。針山じゃだめだって、勝手に思ってたんだ。', en: 'I could have. I just thought it ought to be someone better than a pincushion.' },
    { id: 'a20-09', who: 'kotoha', face: 'sad', ja: 'だから、静かにしたんだ。だれも、返事を待たなくていいように。', en: 'So she made everything quiet. Then nobody has to stand there waiting for an answer.' },
    { id: 'a20-10', who: 'sena', face: 'sad', ja: 'あたし、もう、その子に勝ちたくないな。', en: 'I don\'t want to beat her any more.' },
    { id: 'a20-11', who: 'claire', face: 'brave', ja: 'ええ。では、ノックしに行きましょう。', en: 'No. Let\'s go and knock.' },
  ] },
  // ── Finale: The Quiet Queen ──
  b21: { when: 'before:21', bg: 'throne', music: 'shijima', lines: [
    { cg: '12-throne' },
    { id: 'b21-01', who: 'narrator', ja: '塔のてっぺん。鳴らない鐘が、いくつも、いくつも、下がっている。', en: 'At the top of the tower hang the bells she took. Not one of them rings.' },
    { bg: 'throne' },
    { id: 'b21-02', who: 'shijima', face: 'calm', ja: 'あの階段をのぼって、わざわざ騒ぎに来たのですか。', en: 'All those stairs, only to come and make a noise.' },
    { id: 'b21-03', who: 'kotoha', face: 'brave', ja: '声を、聞きに来ました。あなたの。……小さくても、聞こえます。', en: 'We came to hear you. You can be as quiet as you like. We\'ll listen.' },
    { id: 'b21-04', who: 'shijima', face: 'angry', ja: '静かなら、だれも返事を待たずにすむ。これは、やさしさです。', en: 'Where it is silent, nobody waits for an answer. I am being kind.' },
    { id: 'b21-05', who: 'claire', face: 'sad', ja: 'そのやさしさ、私も試しました。庭が半分、凍りましたけれど。', en: 'I\'ve tried that sort of kind. It froze half my garden.' },
    { id: 'b21-06', who: 'shijima', face: 'sad', ja: 'ぼたん。……おまえも、そちらにいるのね。', en: 'Botan. So that\'s where you went.' },
    { id: 'b21-07', who: 'botan', face: 'worried', ja: 'シジマの味方だよ！ ずっとそうだよ！ 言わなかっただけで！', en: 'I\'m on your side! I always was! I just never said so!' },
    { id: 'b21-08', who: 'shijima', face: 'angry', ja: 'もう、たくさん。……お静かに。', en: 'Enough. Hush, all of you.' },
  ] },
  en: { when: 'ending', bg: 'runway', music: 'ending', lines: [
    { cg: '08-sunrise' },
    { sfx: 'cheer' },
    { id: 'en-01', who: 'shopkeeper', ja: 'さあ、今日こそ聞くよ！ そのドレス、いったいだれが作ったんだい？', en: 'Right, I\'m not leaving till I hear it! Who MADE these dresses?' },
    { id: 'en-02', who: 'sena', face: 'calm', ja: 'あたしは、黙ってる。三分はいける。', en: 'I\'m not saying a word. I can do three minutes.' },
    { id: 'en-03', who: 'kotoha', face: 'worried', ja: 'あの……えっと……。', en: 'Um. It was... They\'re...' },
    { id: 'en-04', who: 'kotoha', face: 'brave', ja: 'わたしが、作りました。', en: 'I made them.' },
    { id: 'en-05', who: 'kotoha', face: 'happy', ja: 'わたしが作ったんです！ ポケットも、ぜんぶ！ 寸法は……教室で、見て覚えました！', en: 'I made them! All the pockets! And I guessed your sizes in class! Sorry!' },
    { id: 'en-06', who: 'shopkeeper', ja: 'なんだ、あんた、立派な仕立て屋さんじゃないか！', en: 'Well, then! You\'re a dressmaker!' },
    { id: 'en-07', who: 'kotoha', face: 'happy', ja: '……はい！ 仕立て屋の、コトハです！', en: 'Yes! I\'m Kotoha, and I\'m a dressmaker!' },
    { id: 'en-08', who: 'shijima', face: 'happy', ja: 'こちらは、わたくしが。……同じく仕立て屋の、シジマです。', en: 'And I made this one. Shijima. Also a dressmaker.' },
    { id: 'en-09', who: 'sena', face: 'happy', ja: '知ってたー！ ポケットで気づいてたー！ 言いたかったー！', en: 'I KNEW IT! I knew from the pockets! I\'ve been BURSTING!' },
    { id: 'en-10', who: 'claire', face: 'happy', ja: '四十秒。新記録ですね、セナ。', en: 'Forty seconds, Sena. That\'s a new record.' },
    { id: 'en-11', who: 'shopkeeper', ja: 'ほら、いす持ってきたよ。歌はまだかい？', en: 'I\'ve brought my chair, you know. When does the singing start?' },
    { cg: '16-machine' },
    { music: 'atelier' },
    { id: 'en-12', who: 'kotoha', face: 'happy', ja: 'このミシン、古いんです。もうすぐ百歳で……。', en: 'You have to be patient with this machine. It\'s nearly a hundred.' },
    { id: 'en-13', who: 'shijima', face: 'calm', ja: 'では、わたくしより年下ね。やさしくしてあげましょう。', en: 'Younger than I am, then. I shall be gentle with it.' },
    { id: 'en-14', who: 'botan', face: 'worried', ja: '机に、知らない針山がいるんだけど。……べつに、気にしてないけど。', en: 'There\'s another pincushion on that table. I\'m not upset. I\'m just mentioning it.' },
    { id: 'en-15', who: 'sena', face: 'happy', ja: 'シジマも月曜から同じクラス！ となりの席、とっといた！', en: 'Shijima\'s in our class from Monday! I\'ve saved her the seat next to mine!' },
    { id: 'en-16', who: 'shijima', face: 'happy', ja: 'それは……耳あてを、縫っておかなくては。', en: 'Then I had better sew myself some earmuffs.' },
    { bg: 'title' },
    { music: 'title' },
    { sfx: 'bellhill' },
    { id: 'en-17', who: 'narrator', ja: '朝六時。三百の鐘と「うるさいよ！」の声が、町じゅうに鳴りひびく。', en: 'Six in the morning. Three hundred bells, and somebody shouting, "Keep it down!"' },
  ] },
};

// Stage 21's last phase, shown over the throne. `said` scenes work in any order: play each after its word is woven.
// Order: intro, the three words, tadaima, the player weaves the answer, after. The `ending` scene follows.
export const FINALE = {
  intro: [
    { bg: 'throne' },
    { music: 'letter' },
    { id: 'fi-01', who: 'shijima', face: 'sad', ja: 'えりが……。見ないで。聞かないで。', en: 'My collar... Do not look. Do not listen.' },
    { id: 'fi-02', who: 'kotoha', face: 'calm', ja: '戦うのは、もうおしまい。セナちゃん、クレアちゃん、いいよね？', en: 'No more fighting. Sena, Claire. All right?' },
    { id: 'fi-03', who: 'sena', face: 'calm', ja: 'うん。ことば、三つとも持ってきた。ぶつけるんじゃなくて、渡そう。', en: 'All right. We\'ve brought you three words. They\'re not for throwing.' },
    { id: 'fi-04', who: 'claire', face: 'calm', ja: 'どれからでも。コトハさんの、言いたい順に。', en: 'Start wherever you like, Kotoha.' },
  ],
  said: {
    ohayou: [
      { id: 'fo-01', who: 'kotoha', face: 'calm', ja: 'シジマさん、おはようございます。', en: 'Good morning to you, Shijima.' },
      { id: 'fo-02', who: 'shijima', face: 'sad', ja: '……今は、真夜中です。', en: 'It is the middle of the night.' },
      { id: 'fo-03', who: 'kotoha', face: 'happy', ja: 'はい。あいさつ、いつも出おくれるんです、わたし。', en: 'I know. I\'m always a bit late with that one.' },
    ],
    gomenne: [
      { id: 'fg-01', who: 'sena', face: 'sad', ja: '返事、だれもしなくて、ごめんね。', en: 'I\'m sorry, my friend. Somebody should have answered you.' },
      { id: 'fg-02', who: 'shijima', face: 'sad', ja: 'あなたは、生まれてもいなかったでしょう。', en: 'You were not even born.' },
      { id: 'fg-03', who: 'sena', face: 'calm', ja: 'そうだけど。百年だれも言ってないなら、あたしが言う。', en: 'Nope. But if nobody\'s said it in a hundred years, I will.' },
    ],
    arigatou: [
      { id: 'fa-01', who: 'claire', face: 'calm', ja: 'あの赤いドレスを、ありがとうございます。今夜も舞台に立っていますよ。', en: 'Thank you for the crimson gown. She\'s on stage in it tonight.' },
      { id: 'fa-02', who: 'shijima', face: 'sad', ja: '……左のそで口が、少し、ゆがんでいます。', en: 'The left cuff is a little crooked.' },
      { id: 'fa-03', who: 'kotoha', face: 'happy', ja: '見ました。あそこが、いちばんすきです。', en: 'I saw. It\'s my favourite part.' },
    ],
  },
  tadaima: [
    { music: null },
    { id: 'ft-01', who: 'shijima', face: 'sad', ja: '……毎晩、戸口で、言っていたことばがあります。', en: 'There was something I used to say. Every evening, at the door.' },
    { id: 'ft-02', who: 'shijima', face: 'sad', ja: '……ただいま。', en: '...I\'m home.' },
  ],
  after: [
    { bg: 'throne' },
    { music: 'ending' },
    { sfx: 'bellgreat' },
    { transform: 'shijima' },
    { cg: '07-okaeri' },
    { id: 'fz-01', who: 'botan', face: 'happy', ja: 'おかえり、シジマ。……百年も前から、言いたかったんだ。', en: 'Welcome home. I\'ve had that ready for a hundred years.' },
    { id: 'fz-02', who: 'shijima', face: 'happy', ja: 'ばかね。……わたくしの針、まだ、しまってあるの？', en: 'You silly thing. Have you still got all my pins?' },
    { sfx: 'bellhill' },
    { id: 'fz-03', who: 'shijima', face: 'calm', ja: '……にぎやかですね。外は、いつもこうなの？', en: 'It\'s loud out there. Is it always this loud?' },
    { id: 'fz-04', who: 'sena', face: 'happy', ja: 'これは鐘だけ。あたしが歌うと、もっとすごいよ。', en: 'That\'s only the bells. Wait till I start.' },
    { id: 'fz-05', who: 'claire', face: 'happy', ja: 'お席も、とってあります。まだ、だれも蹴っていません。', en: 'We\'ve saved you a chair. Nobody\'s kicked it yet.' },
    { id: 'fz-06', who: 'kotoha', face: 'calm', ja: '日の出に、ショーがあるんです。……いっしょに、歩きませんか？', en: 'We\'ve got a show at sunrise. Would you like to walk in it with us?' },
  ],
};

// Short shouts for stages, results and the Atelier. Shijima's are for after the story.
export const BARKS = {
  kotoha: {
    hurt: [
      { id: 'bark-kotoha-hurt-1', ja: 'いたっ……ほつれてない？', en: 'Ow! Is the hem all right?' },
      { id: 'bark-kotoha-hurt-2', ja: 'へ、平気です！', en: 'I\'m fine! I\'m fine!' },
    ],
    win: [
      { id: 'bark-kotoha-win-1', ja: 'やった……声、出せた！', en: 'We did it! Out loud!' },
      { id: 'bark-kotoha-win-2', ja: '聞いて、鐘が鳴ってる！', en: 'Listen! It\'s ringing!' },
    ],
    lose: [
      { id: 'bark-kotoha-lose-1', ja: 'ごめん……ちょっと、座らせて。', en: 'Sorry... I need to sit down.' },
      { id: 'bark-kotoha-lose-2', ja: 'つくろって、もう一回。', en: 'We\'ll mend it and try again.' },
    ],
    ready: [
      { id: 'bark-kotoha-ready-1', ja: 'い、いきます！', en: 'O-okay! Here I go!' },
      { id: 'bark-kotoha-ready-2', ja: '大きな声、出します！', en: 'Right. Big voice.' },
    ],
    cheer: [
      { id: 'bark-kotoha-cheer-1', ja: 'すごい、すごい！', en: 'Oh, that was lovely!' },
      { id: 'bark-kotoha-cheer-2', ja: '今の、もう一回見たい！', en: 'Could you do that again?' },
    ],
    transform: [
      { id: 'bark-kotoha-transform-1', ja: 'すきなものを、着ます！', en: 'I\'m wearing what I love!' },
      { id: 'bark-kotoha-transform-2', ja: 'フリル、ぜんぶ開いて！', en: 'Every frill, open up!' },
    ],
  },
  sena: {
    hurt: [
      { id: 'bark-sena-hurt-1', ja: 'いったーい！', en: 'Ow ow ow!' },
      { id: 'bark-sena-hurt-2', ja: '今のは、効いた！', en: 'Okay, I felt that one!' },
    ],
    win: [
      { id: 'bark-sena-win-1', ja: 'ねえ、今の聞いた！？', en: 'Did you HEAR that?' },
      { id: 'bark-sena-win-2', ja: 'アンコール、いっちゃう？', en: 'Encore, anybody?' },
    ],
    lose: [
      { id: 'bark-sena-lose-1', ja: '声、かれた……。', en: 'I\'ve lost... my voice...' },
      { id: 'bark-sena-lose-2', ja: '次は、倍の大声でいく！', en: 'Next time, twice as loud!' },
    ],
    ready: [
      { id: 'bark-sena-ready-1', ja: 'よーし、本番！', en: 'All right! Showtime!' },
      { id: 'bark-sena-ready-2', ja: 'マイクなんて、いらない！', en: 'Who needs a microphone?' },
    ],
    cheer: [
      { id: 'bark-sena-cheer-1', ja: 'いいぞー、もっとー！', en: 'Yes! More of that!' },
      { id: 'bark-sena-cheer-2', ja: '最高じゃん！', en: 'That was amazing!' },
    ],
    transform: [
      { id: 'bark-sena-transform-1', ja: '照明さん、こっちー！', en: 'Spotlight! Over here!' },
      { id: 'bark-sena-transform-2', ja: '派手にいくよ！', en: 'Let\'s make a scene!' },
    ],
  },
  claire: {
    hurt: [
      { id: 'bark-claire-hurt-1', ja: 'まあ、お行儀のわるい。', en: 'Well! How rude.' },
      { id: 'bark-claire-hurt-2', ja: 'お茶が、こぼれます！', en: 'Do mind the tea!' },
    ],
    win: [
      { id: 'bark-claire-win-1', ja: 'では、お茶にしましょうか。', en: 'Now, shall we have tea?' },
      { id: 'bark-claire-win-2', ja: 'きれいに咲きました。', en: 'There. Full bloom.' },
    ],
    lose: [
      { id: 'bark-claire-lose-1', ja: 'すこし……しおれました。', en: 'I\'ve rather... wilted.' },
      { id: 'bark-claire-lose-2', ja: 'まだ、根っこが元気です。', en: 'The roots are still good.' },
    ],
    ready: [
      { id: 'bark-claire-ready-1', ja: '失礼いたします。', en: 'Do excuse us.' },
      { id: 'bark-claire-ready-2', ja: 'いつでも、どうぞ。', en: 'Whenever you\'re ready.' },
    ],
    cheer: [
      { id: 'bark-claire-cheer-1', ja: 'おみごとです！', en: 'Beautifully done!' },
      { id: 'bark-claire-cheer-2', ja: 'つい、見とれてしまいました。', en: 'I quite forgot to blink.' },
    ],
    transform: [
      { id: 'bark-claire-transform-1', ja: '咲くなら、思いきり！', en: 'If I\'m to bloom, I\'ll bloom!' },
      { id: 'bark-claire-transform-2', ja: 'みなさま、お席へどうぞ！', en: 'Do take your seats!' },
    ],
  },
  shijima: {
    hurt: [
      { id: 'bark-shijima-hurt-1', ja: 'あ……糸が、一本。', en: 'Ah. A loose thread.' },
      { id: 'bark-shijima-hurt-2', ja: '平気……いえ、痛いです。', en: 'It is nothing. No. It hurt.' },
    ],
    win: [
      { id: 'bark-shijima-win-1', ja: '鐘が、よろこんでいます。', en: 'The bells are pleased.' },
      { id: 'bark-shijima-win-2', ja: 'さあ、家へ帰りましょう。', en: 'Now, let\'s go home.' },
    ],
    lose: [
      { id: 'bark-shijima-lose-1', ja: 'すこし、休ませてください。', en: 'I must rest a little.' },
      { id: 'bark-shijima-lose-2', ja: '灯りは、つけておいてね。', en: 'Leave a lamp on for me.' },
    ],
    ready: [
      { id: 'bark-shijima-ready-1', ja: 'お静かに。……いえ、どうぞ。', en: 'Hush. Or, no. Do go on.' },
      { id: 'bark-shijima-ready-2', ja: '月が、のぼりました。', en: 'The moon is up.' },
    ],
    cheer: [
      { id: 'bark-shijima-cheer-1', ja: 'よい音でした。', en: 'What a lovely sound.' },
      { id: 'bark-shijima-cheer-2', ja: '拍手は……こう、かしら？', en: 'Do I clap now? Like this?' },
    ],
    transform: [
      { id: 'bark-shijima-transform-1', ja: '幕を、開けましょう。', en: 'Let\'s open the curtains.' },
      { id: 'bark-shijima-transform-2', ja: 'わたくしの、声で。', en: 'In my own voice.' },
    ],
  },
};

// What bosses shout in battle, and the moment their stitches pop.
export const BOSS = {
  mannequin: {
    taunt: [
      { id: 'boss-mannequin-taunt-1', ja: '姿勢が、わるくてよ！', en: 'Posture, girls!' },
      { id: 'boss-mannequin-taunt-2', ja: '帽子を、ごらんなさい。', en: 'Eyes on the hat, please.' },
    ],
    restored: [
      { id: 'boss-mannequin-restored-1', ja: 'あら……窓が、開いたのね。', en: 'Oh! Somebody\'s opened the window.' },
    ],
  },
  tailor: {
    taunt: [
      { id: 'boss-tailor-taunt-1', ja: 'そこも、ほどきましょう。', en: 'That seam will have to go.' },
      { id: 'boss-tailor-taunt-2', ja: 'いやはや、やり直しです。', en: 'No, no. From the beginning.' },
    ],
    restored: [
      { id: 'boss-tailor-restored-1', ja: 'おや。糸が、ほどけない。', en: 'Well, now. The stitches are holding.' },
    ],
  },
  primadonna: {
    taunt: [
      { id: 'boss-primadonna-taunt-1', ja: '拍手が、聞こえなくてよ！', en: 'I can\'t hear you clapping!' },
      { id: 'boss-primadonna-taunt-2', ja: '幕は、まだ下ろさないわ！', en: 'The curtain stays UP!' },
    ],
    restored: [
      { id: 'boss-primadonna-restored-1', ja: 'あら……胸の奥で、何か鳴っているわ。', en: 'Oh. Something in here is humming.' },
    ],
  },
  shijima: {
    taunt: [
      { id: 'boss-shijima-taunt-1', ja: '静かに、なさい。', en: 'Be silent.' },
      { id: 'boss-shijima-taunt-2', ja: '返事など、いりません。', en: 'I need no answer.' },
    ],
    restored: [
      { id: 'boss-shijima-restored-1', ja: '……声が。わたくしの、声が。', en: 'Is that... my voice?' },
    ],
  },
};
