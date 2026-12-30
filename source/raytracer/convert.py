import sys,os;from pam import load;import glob
D=sys.argv[1];os.makedirs(D,exist_ok=True);n=0
for f in sorted(glob.glob('out/*.pam')):
    i=load(f);o=D+'/'+os.path.basename(f)[:-4]+'.webp';q=80
    if 'land' in f or 'limb' in f: q=78
    if '_lamp' in f: i=i.resize((i.width*2//3,i.height*2//3))
    i.save(o,'WEBP',quality=q,method=5,alpha_quality=90);n+=os.path.getsize(o)
print(n//1024,'KB')
