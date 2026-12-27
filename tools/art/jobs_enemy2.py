import json
src=open('tools/art/jobs_enemy.py').read().split("E={")[0]; exec(src)
N="Use the reference only for art style, felt and stitching; the creature is completely different. No flowers, no roses, no petal ruff, no hedgehog, no rosy bear face. "
E={
'mothling':("snip-crow","Mothling: a real moth shape seen from the side in flight: a slim fuzzy cream-coloured powder-puff body with six thin thread legs, four broad wings made of round white and pale-gold lace doilies spread wide, two big flat mother-of-pearl button eyes, comb-like antennae, no visible mouth."),
'musicbox-knight':("snip-crow","Music-box Knight: a small stout wind-up toy knight; closed brass helmet with a dark visor slit and two glowing points of light for eyes, no face visible; torso an open brass music-box cylinder with pins and a steel comb; a big wind-up key in its back; royal-blue enamel armour; a long sewing needle for a lance; a short white plume."),
'chandelier-moth':("snip-crow","Chandelier Moth: an elegant, tall, slender moth in flight, wings built from rows of hanging crystal prisms and gold wire like a chandelier, two candle-tipped antennae with small flames, narrow deep-violet velvet body, large faceted amethyst eyes, no mouth, thin gold legs."),
}
J=[dict(id=k+'-2',out=D+k+'-2.png',size='1024x1024',quality='high',images=[D+r+'.png'],prompt=N+v+' '+F+R) for k,(r,v) in E.items()]
json.dump(J,open('.gamegen/jobs_enemy2.json','w'))
