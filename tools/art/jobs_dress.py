import json
exec(open('tools/art/jobs_mock.py').read().split('J=[')[0])
K="Same person, same face, hair, hair colour, pose, head position and scale as the reference; replace only the clothing, shoes and headpiece. Extravagantly ornate, fully modest magical-girl costume with a closed high neckline and an opaque bodice. "
M={'kotoha':"Keep the pink choker with the small gold bell, and she still offers the trailing ribbon. ",'sena':"Keep the single gold star earring on her left ear. ",'claire':"Keep the white daisy over her right temple. "}
L={
'kotoha-strawberry':"'Strawberry Parade': a very round knee-length tiered-cake dress with whipped-cream ruffles, glossy red panels dotted with gold seed beads, white and pink gingham underskirt, gold marching-band frogging on the bodice, a strawberry-leaf collar, white tights, a tall strawberry shako hat with a cream plume.",
'kotoha-letter':"'Love Letter': a slim floor-length column gown made of layered cream envelopes and lace-edged paper, red heart-shaped wax seals down the front, a red, white and blue airmail-stripe ribbon sash, a cape of folded letters spreading like wings, a hat with a feather quill and postage rosettes. No writing on the paper.",
'kotoha-swan':"'Swan Coronation': a mermaid-line gown in white and ice pink, overlapping satin feathers, a tall collar of pearls curving like a swan's neck round one shoulder, a train folded round the feet like a sleeping swan, a crystal feather crown.",
'sena-comet':"'Comet Cavalier': a musketeer in white and gold: knee breeches, high boots, an asymmetrical comet-tail cape breaking into star-shaped tatters, a jewelled breastplate, lace cuffs, a huge plumed hat.",
'sena-thunder':"'Thunder Idol': a triangular silhouette of yellow and black zigzag pleats over shorts and opaque black tights, stacked lightning-bolt ruffles, a giant translucent bow behind the waist shaped like a speaker cone, gold-studded gloves, a lightning-bolt tiara.",
'sena-clockwork':"'Clockwork Galaxy': a copper and indigo hoop skirt whose open cage, over a full opaque indigo underskirt, is an orrery with little ringed planets on brass rings; gear-tooth lace, garlands of watch chains, a clock-face collar without numerals, a ringed-planet hat.",
'claire-greenhouse':"'Greenhouse Queen': a floor-length gown shaped like a Victorian glasshouse: leaded-glass panels with gold ribs over ferns and orchids on opaque emerald silk, a tall fan collar of palm leaves, a glass dome crown.",
'claire-honeybee':"'Honeybee Waltz': puffed sleeves and a beehive skirt in ribbed honey-gold tiers, brown velvet bands, hexagon lace dripping amber beads, sheer cape-wings, a bonnet with curled antennae.",
'claire-autumn':"'Autumn Opera': a layered kimono-inspired gown, long sleeves shading from green through gold to scarlet, maple-leaf brocade, a huge fan-shaped obi bow, tasselled gold cords, a hair comb of red maple leaves.",
}
J=[]
for k,v in L.items():
    g=k.split('-')[0]; J.append(dict(id=k,out=D+k+'.png',images=[D+g+'-base.png'],quality='xhigh',prompt=K+v+' '+M[g]+ST))
J.append(dict(id='shijima-homecoming',out=D+'shijima-homecoming.png',images=[D+'shijima-base2.png',D+'shijima-sovereign.png'],quality='xhigh',prompt="The person in the first reference: same face, hair, head position and scale. She wears 'Homecoming', the gown of the second reference transformed and opened up: the same tiered cathedral cut, bells and veils, but now moonlit lavender and cream; the black lace veils drawn back like open curtains to show a starry night-blue lining; the bells warm gold; the padlocks gone, a soft lace collar lying down so her whole face shows; a lantern-moon crown; a soft cream shawl. Closed modest neckline. Pose: both hands open and held out a little in welcome, a small tender smile. "+ST))
json.dump(J,open('.gamegen/jobs_dress.json','w'))
