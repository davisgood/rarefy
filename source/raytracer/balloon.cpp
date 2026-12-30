#include "core.h"
// units: envelope radius = 1 ; centre of image like the game (y down in game). gore profile matches the 2D one
static F prof(F t){if(t<=0||t>=1)return 0;return t<.45f?sqrtf(1-powf((.45f-t)/.45f,2)):.17f+.83f*powf(cosf((t-.45f)/.55f*1.5707963f),1.25f);}
const int G=28;
int main(int n,char**v){int spp=atoi(v[1]);int from=n>2?atoi(v[2]):0,to=n>3?atoi(v[3]):18;int W=n>4?atoi(v[4]):360,H=W*3.1f/2.2f;
 Scene s;s.bmin=V(-1.05f,-1.95f,-1.05f);s.bmax=V(1.05f,1.08f,1.05f);s.eps=.0022f;s.step=.7f;s.half=1.1f;s.look=V(0,-.43f,0);s.eye=V(0,-1.75f,7.f);
 auto env=[](V p){F y=1-p.y,t=y/2.24f;F ph=atan2f(p.x,p.z),r=hypotf(p.x,p.z);F g=fabsf(sinf(ph*G/2.f));F tt=clampf(t,.0001f,.9999f);F R=prof(tt)*(1+.022f*(sqrtf(g+.02f)-.6f)*sstep(0,.2f,tt)*(1-.4f*sstep(.8f,1,tt)));R*=1+.0014f*sinf(t*95);
  F e=.004f,sl=(prof(min(tt+e,.999f))-prof(max(tt-e,.001f)))/(2*e*2.24f);F d=(r-R)/sqrtf(1+min(sl*sl,30.f));if(t<0)d=max(d,hypotf(r*.2f,-y));F shell=fabsf(d)-.006f;if(t>1)return hypotf(max(0.f,r-.17f),y-2.24f);if(t>.93f)return max(shell,-1.f);return t<0?max(d,-y):d;};
 s.map=[&](V p){D h{env(p),0};if(p.y<-1.0f){V a=p;a.x=fabsf(a.x);a.z=fabsf(a.z);
   h=U(h,{cap(a,V(.105f,-1.24f,.105f),V(.075f,-1.52f,.075f),.0045f),1});h=U(h,{cap(a,V(.09f,-1.5f,.075f),V(.105f,-1.66f,.085f),.009f),2});
   V b=p-V(0,-1.75f,0);F q=box(b,V(.135f+b.y*.08f,.095f,.105f+b.y*.08f),.02f);q=max(q,-box(b-V(0,.05f,0),V(.112f,.1f,.082f),.01f));q+=.0022f*sinf(b.y*260)*sinf((b.x+b.z)*190);h=U(h,{q*.8f,3});
   V r=b-V(0,.093f,0);F rr=box(r,V(.147f,.011f,.117f),.01f);rr=max(rr,-box(r,V(.115f,.05f,.085f),.01f));h=U(h,{rr,4});
   F fr=box(p-V(0,-1.505f,0),V(.09f,.009f,.075f),.004f);fr=max(fr,-box(p-V(0,-1.505f,0),V(.072f,.04f,.058f)));h=U(h,{fr,2});h=U(h,{cyly(p-V(.028f,-1.5f,0),.024f,.03f),2});h=U(h,{cyly(p-V(-.03f,-1.5f,0),.024f,.03f),2});
   h=U(h,{ell(p-V(-.055f,-1.6f,.01f),V(.026f,.031f,.027f)),5});h=U(h,{cap(p,V(-.055f,-1.66f,.01f),V(-.055f,-1.72f,.01f),.036f),6});h=U(h,{cap(p,V(-.03f,-1.66f,.02f),V(-.012f,-1.58f,.03f),.012f),6});
   h=U(h,{ell(p-V(.05f,-1.61f,0),V(.025f,.03f,.026f)),5});h=U(h,{cap(p,V(.05f,-1.67f,0),V(.05f,-1.73f,0),.035f),7});}
   return h;};
 int A=0xb02f33,S=0xeed3a6,N=0x24386b,T=0x2f7f80,K=0x1c1c28,GO=0xe0a53a,C=0xd0714a;int skin=0,mode=0;
 auto paint=[&](int i,int j){switch(skin){case 0:return i%3==1?S:A;case 1:return j>2&&j<6?(j==4?A:S):N;case 2:return (i+j)%2?S:T;case 3:return j<2||j==7?K:i%2?C:0x964a34;case 4:{int c[3]={N,0x66539b,S};return c[(j+i%2)%3];}default:return j==4?GO:j==5?0x80591f:K;}};
 s.mat=[&](int m,V p,V){Mat k;if(m==0){F ph=atan2f(p.x,p.z)+3.14159265f/2+6.2831853f;F g=ph/6.2831853f*G;int i=((int)floorf(g))%G;F t=clampf((1-p.y)/2.24f,0,.999f);F row=powf(t,.8f)*11;k.alb=hex(paint(i,(int)row));F e=fractf(g),seam=min(e,1-e)*prof(t);k.alb=k.alb*(1-.38f*(1-sstep(.0f,.035f,seam)))*(1-.16f*(1-sstep(0,.05f,min(fractf(row),1-fractf(row)))));k.alb=k.alb*(.93f+.12f*vnoise(p*26));k.rough=.55f;k.spec=.035f;k.trans=.16f;if(t>.955f)k.alb=hex(0x24242e);}
  else if(m==1)k.alb=V(.06f);else if(m==2){k.alb=V(.55f,.56f,.6f);k.metal=1;k.rough=.35f;k.spec=.5f;}else if(m==3){F w=.65f+.35f*sinf(p.y*260)*sinf((p.x+p.z)*190);k.alb=hex(0x9a6436)*w;}else if(m==4){k.alb=hex(0x5a2f1c);k.rough=.4f;k.spec=.05f;}else if(m==5)k.alb=p.y>-1.59f?hex(0x3a261c):hex(0xc99070);else if(m==6)k.alb=hex(0x2f5b8c);else k.alb=hex(0xc7b48a);return k;};
 const char*names[]={"sunrise","regatta","harlequin","ladybird","zigzag","eclipse"};
 for(int q=from;q<to;q++){skin=q/3;mode=q%3;s.L=Light();s.L.up=s.L.up*.5f;s.L.hor=s.L.hor*.5f;s.L.down=s.L.down*.7f;s.L.sunc=V(3.7f,2.9f,2.15f);s.extra=nullptr;
  if(mode==1){s.L.sunc=V(3.6f,3.5f,3.3f);s.L.up=V(.012f,.014f,.025f);s.L.hor=V(.03f,.045f,.08f);s.L.down=V(.12f,.24f,.5f);s.L.soft=.008f;}
  if(mode==2){s.L.sunc=V(0);s.L.up=s.L.hor=s.L.down=V(0);s.extra=[&](V p,V nn,V alb){V l=V(0,-1.36f,0)-p;F d2=dot(l,l);if(p.y>-1.25f){V a=V(0,-.75f,0)-p;F b=dot(a,a);F c=max(0.f,-dot(nn,norm(a)))*.55f+.45f;return alb*V(2.3f,1.25f,.55f)*(c*(.5f/(.22f+b)))*(.45f+.55f*sstep(1,-1.2f,p.y));}V ld=norm(l);return alb*V(1.f,.62f,.3f)*(max(0.f,dot(nn,ld))*.16f/(d2+.01f));};}
  render(s,string("b_")+names[skin]+(mode==0?"":mode==1?"_space":"_lamp"),W,H,spp);}
}
