import json,glob,os
P=("Exact same picture, same size, same position, same outline, repainted as a flat colour segmentation map with hard edges and NO shading, NO gradients, NO texture, NO lines: "
"all skin (face, neck, ears, bare hands) AND all hair AND the eyes AND everything on the face: flat pure black #000000. "
"The largest fabric area of the costume (the main colour, including its lighter and darker folds): flat pure red #FF0000. "
"The secondary fabrics (contrast panels, bows, underskirts, lace, flowers, stockings, gloves, shoes): flat pure blue #0000FF. "
"All metal trim, embroidery thread, jewels, chains and buttons: flat pure green #00FF00. Transparent background stays transparent. Only these four flat colours.")
J=[dict(id='mask-'+os.path.basename(f)[:-4],out=f'.gamegen/candidates/mask/{os.path.basename(f)}',size='1024x1536',quality='xhigh',images=[f],prompt=P) for f in sorted(glob.glob('originals/girls/*.png')) if not f.endswith(('-base.png','botan.png'))]
json.dump(J,open('.gamegen/jobs_mask.json','w'))
