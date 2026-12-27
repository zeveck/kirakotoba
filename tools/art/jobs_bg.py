import json
D='.gamegen/candidates/bg/'
BG="Polished modern anime background painting, painterly highlights, clean shapes, pastel jewel palette of rose pink, champagne gold, mint and violet, soft light from the top left. No people, no text, no lettering, no signs with writing. Point of interest in the middle third, calm darker lower half. "
V={
'garden':"The Glass Garden: inside a grand Victorian glasshouse split down the middle by one tall cracked pane; the left side warm, sunlit and full of flowers, the right side cold, blue and overgrown with bare vines; an empty tea table in the centre; small silent bells among the leaves.",
'opera':"The Opera of Silence: the inside of an abandoned opera house seen from the stage, plum velvet boxes and seats under pale dust sheets, unlit crystal chandeliers, moths, a single shaft of light.",
'atelier':"The Atelier: a cosy round attic dressmaking studio with a three-way mirror, a wall of ribbon spools in every colour, dress forms, fabric bolts, fairy lights and a round window at golden hour; clear open floor in the middle.",
'runway':"The Dream Runway: a glowing fashion catwalk of light stretching over a still lake full of reflected stars, floating lanterns, arches of ribbon and flowers, violet night sky.",
'dream':"A dream sky: floating antique wardrobes and ornate doors of different colours drifting among violet and rose clouds, ribbons linking them, stars.",
'title':"Suzunari, a hillside Japanese seaside shopping town at dawn seen from above, terraces of cream houses climbing to a tall white bell tower at the top, strings of bells across the lanes, sea and pink clouds behind; open calm sky in the upper part and calm darker foreground.",
}
J=[dict(id='bg-'+k,tool='nanogen',transparent=False,out=D+k+'.jpg',prompt=BG+v) for k,v in V.items()]
J+=[dict(id='bg-map',tool='nanogen',transparent=False,aspect='9:16',out=D+'map-tall.jpg',prompt=BG.split('Point of')[0]+"A tall illustrated bird's-eye map of Suzunari, a hillside seaside town: one winding stone path climbs from the harbour at the bottom, through a shopping street with striped awnings strung with bells, past a large Victorian glasshouse garden half way up, past a plum-domed opera house higher up, to a tall white bell tower at the very top under a crescent moon. The path is clear and unobstructed. No labels.")]
json.dump(J,open('.gamegen/jobs_bg.json','w'))
