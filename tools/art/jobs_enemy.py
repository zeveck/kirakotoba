import json
D='.gamegen/candidates/enemies/'
R="Polished modern anime illustration, soft cel shading with painterly highlights, clean fine lineart, pastel jewel palette of rose pink, champagne gold, mint and violet, soft rim light from the top left. Isolated on a transparent background, no ground, no shadow, no text, no numbers. "
A="Use the reference only for art style and rendering. "
F="One of a family of enchanted lost sewing-room and theatre things, made of felt, cloth and thread with visible hand stitching, sad and funny rather than frightening, painted in its full happy colours; one small glowing coloured bell visible in its chest. Faces left, whole body inside the frame, simple readable silhouette. "
E={
'mothling':"Mothling: a plump powder-puff moth, fluffy cream and rose body, wings of white lace doilies, round shiny button eyes, feathery antennae, small plain closed mouth.",
'snip-crow':"Snip Crow: a cocky crow whose beak is a pair of gold sewing scissors, feathers of navy and violet ribbon scraps, thread-spool feet.",
'muffler-snake':"Muffler Snake: a coiled snake that is one very long knitted scarf in mint and cream stripes with a fringed tail, two blunt knitting-needle fangs, sleepy eyes.",
'zipper-imp':"Zipper Imp: a mischievous small coin purse creature in magenta velvet, its wide grin a gold zipper, little stubby arms and legs, a zip-pull tail.",
'static-cat':"Static Cat: a very fluffy cat made of balled-up woolly tights and lint, lilac and grey-pink, fur standing on end with small golden sparks, two odd socks clinging to its back.",
'musicbox-knight':"Music-box Knight: a small stout knight whose torso is a brass music-box cylinder with a comb, a big wind-up key in its back, rose enamel armour, a needle for a lance, a plume.",
'chandelier-moth':"Chandelier Moth: an elegant large moth with wings of hanging crystal prisms and gold wire, candle-tipped antennae, violet velvet body.",
'lace-ghost':"Lace Ghost: a floating empty veil of ivory lace in the shape of a curtsying figure with nobody inside, pearl trim, two soft glowing lights for eyes.",
}
J=[dict(id=k,out=D+k+'.png',size='1024x1024',quality='high',images=['originals/girls/botan.png'],prompt=A+v+' '+F+R) for k,v in E.items()]
B={
'boss-mannequin':"Madame Mannequin: a towering haughty dressmaker's dummy, a cream and rose padded torso in an ornate high-necked Victorian gown skirt of pinned pattern pieces, a gilded birdcage under a grand feathered hat for a head with two small glowing lights inside, six arms made of yellow measuring tape. No writing on the tapes.",
'boss-tailor':"The Tailor of Regrets: a tall stooped gentleman made entirely of unfinished coats in deep teal and plum, basting stitches showing, large button spectacles on a long kindly tired cloth face, unpicking the thread of his own sleeve, loose threads trailing.",
'boss-primadonna':"The Prima Donna Who Forgot: a grand vast opera gown in crimson and gold with moth holes, no body visible, a cracked white porcelain mask with sad eyes floating above the high collar, long empty gloves, one holding an empty music stand.",
}
G="Sad and theatrical rather than frightening. The face is clear and in the top third. Faces left. Whole figure inside the frame. "
J+=[dict(id=k,out=D+k+'.png',size='1024x1536',quality='xhigh',images=['originals/girls/botan.png'],prompt=A+v+' '+G+R) for k,v in B.items()]
json.dump(J,open('.gamegen/jobs_enemy.json','w'))
