from PIL import Image
def load(f):
    b=open(f,'rb').read();h,d=b.split(b'ENDHDR\n',1);w=int(h.split(b'WIDTH ')[1].split()[0]);H=int(h.split(b'HEIGHT ')[1].split()[0]);return Image.frombytes('RGBA',(w,H),d)
def sheet(names,cols,bg,out,scale=1):
    I=[load('out/%s.pam'%n) for n in names];w=max(i.width for i in I);h=max(i.height for i in I);S=Image.new('RGB',(w*cols,h*-(-len(I)//cols)),bg)
    for n,i in enumerate(I): S.paste(i,(n%cols*w,n//cols*h),i)
    S.resize((int(S.width*scale),int(S.height*scale))).save(out)
