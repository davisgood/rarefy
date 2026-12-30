import sys,re,json,zipfile,gzip,io,unicodedata,glob
sys.path.insert(0,'.')
import masters as M
from masters import f,norm as mn,nm
from foods import FOODS
print([n for n in dir(M) if n.isupper()])
A=max((getattr(M,n) for n in ('AN','ANIMALS','AM') if hasattr(M,n)),key=len,default=None)
Q=[tuple(q) for q in M.Q]
sw=lambda s:(lambda n,x:n[:1] in s)
def add(c,p,l): Q.append((c,p,l))
if A:
  for l in 'AWLHD': add('nature',f'Name an animal that starts with {l}',f(A,sw(l.lower())))
  add('nature','Name an animal that starts with E or F',f(A,sw('ef')))
  add('nature','Name an animal with exactly five letters in its name',f(A,lambda n,x:len(n)==5))
add('kitchen','Name a food that starts with B',f(FOODS,sw('b')))
add('kitchen','Name a food that starts with S',f(FOODS,sw('s')))
BAD=re.compile(r"\b(vibrator|condoms?|sex|have sex|virginity|prostitute|prostitution|hooters.*|do drugs|get high|speculum|suppository|shithead|bullshit|quadroon|do your wife)\b")
def clean(l):
  out=[]
  for e in l:
    e=e.strip()
    if not e or '!' in e.replace("d'oh!",''): 
      if '!' in e: # keep names whose alias has a real "!" (e.g. jeopardy!)
        parts=[p for p in e.split('=')]
        if len(parts)>1 and not parts[0].endswith('!') and not parts[-1].endswith('!') : pass
        elif len(parts)>1 and not parts[0].endswith('!'): pass
        else: continue
      else: continue
    ps=[p.strip().rstrip('!').replace('!','') for p in e.split('=')]
    ps=[p for p in ps if p and not BAD.search(p)]
    if ps: out.append('='.join(ps))
  return out
for fn in 'akcpe':
  for line in open(f'{fn}.txt'):
    line=line.strip()
    if not line: continue
    h,a=line.split(' : ',1); c,p=h.split(' | ')
    Q.append((c.strip(),p.strip(),clean(a.split(','))))
# --- open word prompts, filled from a dictionary and ranked by how common the word is
W=set(json.load(open(glob.glob('/root/work/node_modules/an-array-of-english-words/index.json')[0])))
import msgpack
z=zipfile.ZipFile(glob.glob('/root/work/wl/wordfreq*')[0]); d=msgpack.unpackb(gzip.decompress(z.read('wordfreq/data/large_en.msgpack.gz')),raw=False)
rank={}
for i,b in enumerate(d[1:]):
  for w in b: rank[w]=i          # centibels below the top: smaller is commoner
pz=zipfile.ZipFile(glob.glob('/root/work/wl/better*')[0]); prof=set(re.sub(r'[^a-z ]','',x.strip().lower()) for x in pz.read('better_profanity/profanity_wordlist.txt').decode().split('\n'))
prof-={'','ham','screw','lube','crappy'}
prof|={'jew','gyp','wop','fag','coon','kike','spic','gook','goy','poon','yid','nazi','nazis','boong','jism','gyppo','zionism','nazism','rape'}
def words(test,cut): return sorted((w for w in W if test(w) and w in rank and rank[w]<=cut and w not in prof and not any(len(b)>3 and b in w for b in prof)),key=lambda w:rank[w])
def openq(c,p,test,cut,gem,extra=()):
  l=words(test,cut); l=[w for w in l if w!=gem and not (w.endswith('s') and w[:-1] in l and p.find('three')<0)]
  Q[:]=[q for q in Q if q[1]!=p]; Q.append((c,p,l+[gem])); print(p,len(l),l[:8],l[-5:])
openq('play','Name a word that contains a double O',lambda w:'oo' in w and len(w)<13,800,'oology')
openq('play','Name a word with exactly three letters that has no A in it',lambda w:len(w)==3 and 'a' not in w,800,'zuz')
openq('play',"Name a word with the letter Q that doesn't start with Q",lambda w:'q' in w[1:] and w[0]!='q' and len(w)<15,800,'tranq')
openq('play','Name a word that contains a Z',lambda w:'z' in w and len(w)<12,800,'syzygy')
openq('play','Name a word that ends in -tion',lambda w:w.endswith('tion'),800,'floccinaucinihilipilification')
openq('play','Name a word that ends in -ism',lambda w:w.endswith('ism') and len(w)>4,800,'antidisestablishmentarianism')
openq('play','Name a word with exactly two letters',lambda w:len(w)==2,800,'qi')
openq('play','Name a word that starts with Z',lambda w:w[0]=='z',800,'zyzzyva')
openq('play',"Name a word with the letter J that doesn't start with J",lambda w:'j' in w[1:] and w[0]!='j',800,'hajj')
openq('play','Name a word that ends in the letter I',lambda w:w[-1]=='i' and len(w)>2,800,'jiu-jitsu' if 0 else 'octopi')
# extra answers people will reasonably try
def patch(p,where,*xs):
  for i,q in enumerate(Q):
    if q[1]==p: l=list(q[2]); l[where:where]=xs; Q[i]=(q[0],p,l); return
  raise SystemExit('no '+p)
patch('Name a country that starts with C',8,'congo=republic of the congo=democratic republic of the congo=dr congo=drc','cote d\'ivoire=ivory coast')
# --- checks on the letter rules, on the main name of each answer
rules={'Name a fruit with 6 or fewer letters':lambda s:len(s)<=6,'Name a body part with four letters or fewer':lambda s:len(s)<=4,'Name a word with a silent K at the start':lambda s:s[:2]=='kn','Name an occupation that starts with P':lambda s:s[0]=='p'}
norm=lambda s:re.sub(r'[^a-z0-9]+',' ',re.sub(r"['’.]",'',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()).replace('&',' and ')).strip()
from collections import Counter
old=open('/root/work/backup-before-end/questions.js').read(); oldp=set(re.findall(r'^\w+ \| (.+)$',old,re.M))
out=[];seen=set();cnt=Counter()
for c,p,l in Q:
  if p in oldp or p in seen: print('DUP prompt',p); continue
  seen.add(p); keys=set(); ans=[]
  for e in l:
    ps=e.split('='); k0=norm(ps[0])
    if k0 in keys: continue
    r=rules.get(p)
    if r and not r(k0.replace(' ','')): print('RULE',p,ps[0]); continue
    keep=[ps[0]]; keys.add(k0)
    for a in ps[1:]:
      k=norm(a)
      if k and k not in keys: keys.add(k); keep.append(a)
    ans.append('='.join(keep))
  n=len(ans); t0=min(8,max(2,round(n*.06))) if n>14 else 1; t1=max(2,round(n*.08)) if n>14 else 1
  if n>200: t0,t1=12,25
  rest=n-t0-t1-1; t2=round(rest*.32); t3=round(rest*.34)
  i=[0,t0,t0+t1,t0+t1+t2,t0+t1+t2+t3,n-1,n]; tiers=[ans[a:b] for a,b in zip(i,i[1:])]
  assert all(tiers),(p,n)
  if n<14: print('small',p,n)
  cnt[c]+=1; out.append(f'{c} | {p}\n'+'\n'.join(','.join(t) for t in tiers))
print(cnt,sum(cnt.values()))
assert '`' not in ''.join(out) and '\\' not in ''.join(out) and '${' not in ''.join(out)
s=old.rstrip(); k=s.rindex('`'); s=s[:k].rstrip()+'\n\n'+'\n\n'.join(out)+'\n'+s[k:]+'\n'
s=re.sub(r'Keep 14 questions per category, or any multiple of 7\.','Add new questions at the end, because saved games refer to them by position.\n   Keep the total a multiple of 7. The daily flight uses 7 a day and repeats after every question has been used.',s)
open('/root/work/qs/questions.new.js','w').write(s); print(len(s))
