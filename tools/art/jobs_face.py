import json
R="Polished modern anime illustration, soft cel shading with painterly highlights, clean fine lineart, big sparkling jewel-like eyes, soft rim light from the top left. Isolated on a transparent background, no ground, no shadow, no text."
G='originals/girls/';D='.gamegen/candidates/faces/'
B="Same person, same face, hair, hair ornaments and outfit as the reference, drawn as a bust portrait from the chest up, head large and centred with a small margin above the hair, facing the viewer turned slightly to the left, hands not visible unless stated. Visibly a 19-year-old young adult, fully clothed. Expression: "
X={
'kotoha':dict(calm="gentle, a little shy, small closed smile",happy="bright delighted open smile, eyes sparkling",worried="flustered and worried, blushing, brows raised, mouth small",brave="determined, brows set, steady eyes, about to speak",sad="sad, eyes glistening, looking slightly down"),
'sena':dict(calm="relaxed confident half smile",happy="huge laughing grin, eyes bright",worried="startled, eyes wide, mouth open",brave="fierce and fired up, one fist raised beside her chin",sad="guilty and downcast, biting her lip, looking away"),
'claire':dict(calm="serene polite smile",happy="warm laughing smile, eyes softly closed",worried="concerned, one hand at her cheek",brave="cool and resolute, chin up",sad="hurt and holding back tears, looking away"),
'shijima':dict(calm="quiet, distant, unreadable",happy="a small, surprised, tender first smile",sad="tears running down her cheeks, lips parted",angry="cold and commanding, eyes narrowed"),
}
J=[]
for g,e in X.items():
    ref='shijima-homecoming' if g=='shijima' else g+'-base'
    for k,v in e.items(): J.append(dict(id=f'{g}-{k}',out=D+f'{g}-{k}.png',size='1024x1024',images=[G+ref+'.png'],prompt=B+v+'. '+R))
for k,v in dict(calm="friendly small smile",happy="overjoyed, mouth wide open, both paws up",worried="alarmed, eyes round, paws at cheeks").items():
    J.append(dict(id='botan-'+k,out=D+f'botan-{k}.png',size='1024x1024',images=[G+'botan.png'],prompt="The same mascot as the reference, identical design, head and upper body large in the frame, facing slightly left. Expression: "+v+'. '+R))
C={'kotoha':"rose-pink satin ribbons and heart-shaped sparkles",'sena':"gold ribbons and star sparkles",'claire':"mint ribbons and flower petals",'shijima':"violet ribbons and crescent sparkles"}
for g,v in C.items():
    J.append(dict(id='cutin-'+g,out=D+f'cutin-{g}.png',size='1536x1024',quality='xhigh',images=[G+(('shijima-homecoming') if g=='shijima' else g+'-base')+'.png'],prompt="Same person, same face, hair and hair ornaments as the reference. Dramatic magical-girl transformation close-up: her face fills the frame from the brows to the chin, seen at a dynamic slight tilt, eyes blazing with light and determination, confident smile, a high closed satin collar below the chin, fully clothed, no bare shoulders; surrounded by swirling "+v+". "+R))
json.dump(J,open('.gamegen/jobs_face.json','w'))
