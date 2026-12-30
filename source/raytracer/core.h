// Small path tracer for signed-distance scenes. Sun = area light from the right, sky = dome, 2 bounces.
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <functional>
#include <thread>
#include <atomic>
#include <string>
#include <algorithm>
using std::min;using std::max;using std::string;typedef float F;
struct V{F x,y,z;V(F a=0):x(a),y(a),z(a){}V(F a,F b,F c):x(a),y(b),z(c){}};
inline V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};}inline V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};}inline V operator*(V a,V b){return{a.x*b.x,a.y*b.y,a.z*b.z};}inline V operator*(V a,F s){return{a.x*s,a.y*s,a.z*s};}inline V operator-(V a){return{-a.x,-a.y,-a.z};}
inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}inline F len(V a){return sqrtf(dot(a,a));}inline V norm(V a){return a*(1/max(len(a),1e-9f));}inline V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
inline F clampf(F v,F a=0,F b=1){return v<a?a:v>b?b:v;}inline F mixf(F a,F b,F t){return a+(b-a)*t;}inline V mix(V a,V b,F t){return a+(b-a)*t;}inline F sstep(F a,F b,F v){F t=clampf((v-a)/(b-a));return t*t*(3-2*t);}inline F fractf(F x){return x-floorf(x);}
inline V hex(int h){auto g=[](int v){return powf(v/255.f,2.2f);};return{g(h>>16&255),g(h>>8&255),g(h&255)};}
struct Rng{uint32_t s;Rng(uint32_t a){s=a*747796405u+2891336453u;next();next();}uint32_t next(){s^=s<<13;s^=s>>17;s^=s<<5;return s;}F f(){return (next()>>8)*(1/16777216.f);}};
inline F h3(int x,int y,int z){uint32_t n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)*(1/16777215.f);}
inline F vnoise(V p){int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);F u=p.x-X,v=p.y-Y,w=p.z-Z;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);w=w*w*w*(w*(w*6-15)+10);
 auto L=[&](int k){return mixf(mixf(h3(X,Y,Z+k),h3(X+1,Y,Z+k),u),mixf(h3(X,Y+1,Z+k),h3(X+1,Y+1,Z+k),u),v);};return mixf(L(0),L(1),w);}
inline F fbm(V p,int o=5){F s=0,a=.5;for(int i=0;i<o;i++){s+=a*vnoise(p);p=V(p.y*1.2f+p.x*1.6f,p.y*1.6f-p.x*1.2f,p.z*2.02f)+V(7.1f,3.3f,5.7f);a*=.5;}return s;}
// ---- distance helpers
struct D{F d;int m;};inline D U(D a,D b){return a.d<b.d?a:b;}
inline F sph(V p,F r){return len(p)-r;}inline F ell(V p,V r){F k0=len(V(p.x/r.x,p.y/r.y,p.z/r.z)),k1=len(V(p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)));return k1<1e-6?-min(r.x,min(r.y,r.z)):k0*(k0-1)/k1;}
inline F box(V p,V b,F r=0){V q(fabsf(p.x)-b.x+r,fabsf(p.y)-b.y+r,fabsf(p.z)-b.z+r);return len(V(max(q.x,0.f),max(q.y,0.f),max(q.z,0.f)))+min(max(q.x,max(q.y,q.z)),0.f)-r;}
inline F cap(V p,V a,V b,F r,F r2=-1){V pa=p-a,ba=b-a;F h=clampf(dot(pa,ba)/dot(ba,ba));return len(pa-ba*h)-(r2<0?r:mixf(r,r2,h));}
inline F cylx(V p,F r,F h){F a=sqrtf(p.y*p.y+p.z*p.z)-r,b=fabsf(p.x)-h;return min(max(a,b),0.f)+hypotf(max(a,0.f),max(b,0.f));}inline F cyly(V p,F r,F h){return cylx(V(p.y,p.x,p.z),r,h);}inline F cylz(V p,F r,F h){return cylx(V(p.z,p.y,p.x),r,h);}
inline F smin(F a,F b,F k){F h=max(k-fabsf(a-b),0.f)/k;return min(a,b)-h*h*k*.25f;}
inline V ry(V p,F a){F c=cosf(a),s=sinf(a);return{c*p.x+s*p.z,p.y,-s*p.x+c*p.z};}inline V rz(V p,F a){F c=cosf(a),s=sinf(a);return{c*p.x-s*p.y,s*p.x+c*p.y,p.z};}inline V rx(V p,F a){F c=cosf(a),s=sinf(a);return{p.x,c*p.y-s*p.z,s*p.y+c*p.z};}
// swept wing panel in x/z plane starting at root z0 out to span, chord root->tip, sweep; thickness th. p.z>=0 side
inline F wing(V p,F xLE,F chord,F tip,F sweep,F span,F th,F dihedral=0){F t=clampf(p.z/span),c=mixf(chord,tip,t),x0=xLE-sweep*t,xm=x0-c*.5f;F y=p.y-dihedral*p.z;F u=clampf((x0-p.x)/c);F thick=max(.12f,th*mixf(1,tip/chord,t))*(2.6f*sqrtf(u)*(1-u)+.12f);
 F dx=fabsf(p.x-xm)-c*.5f,dz=max(-p.z,p.z-span),dy=fabsf(y)-thick;F k=max(dx,max(dz,dy));V q(max(dx,0.f),max(dy,0.f),max(dz,0.f));return (k<0?k:len(q))*.75f;}
// ---- materials and light
struct Mat{V alb;F rough=1,spec=0,metal=0;V emit=V(0);F trans=0;};
struct Light{V sun=norm(V(.82f,.42f,.38f)),sunc=V(3.1f,2.35f,1.7f),up=V(.42f,.55f,.95f),hor=V(1.05f,.72f,.6f),down=V(.28f,.24f,.34f);F soft=.03f;
 V sky(V d)const{F t=d.y;V c=t>0?mix(hor,up,powf(t,.55f)):mix(hor*.75f,down,powf(-t,.5f));F s=max(0.f,dot(d,sun));return c+sunc*(powf(s,60)*.5f);} };
struct Scene{std::function<D(V)> map;std::function<Mat(int,V,V)> mat;Light L;V bmin,bmax;F eps=.02f,step=.85f;V eye=V(0,0,600);V up=V(0,1,0);F half=60;/*half width in world units*/V look=V(0);F fov=0;std::function<V(V,V,V)> extra;struct Disc{V c,n;F r;V col;F a;};std::vector<Disc> discs;};
inline bool bounds(const Scene&s,V o,V d,F&a,F&b){a=0;b=1e9;F O[3]={o.x,o.y,o.z},Q[3]={d.x,d.y,d.z},l[3]={s.bmin.x,s.bmin.y,s.bmin.z},h[3]={s.bmax.x,s.bmax.y,s.bmax.z};for(int i=0;i<3;i++){F iv=1/(fabsf(Q[i])<1e-9f?1e-9f:Q[i]),t0=(l[i]-O[i])*iv,t1=(h[i]-O[i])*iv;if(t0>t1)std::swap(t0,t1);a=max(a,t0);b=min(b,t1);}return b>a;}
inline bool trace(const Scene&s,V o,V d,F&t,int&m){F a,b;if(!bounds(s,o,d,a,b))return false;t=a;for(int i=0;i<260&&t<b;i++){D h=s.map(o+d*t);if(h.d<s.eps){m=h.m;return true;}t+=max(h.d*s.step,s.eps*.6f);}return false;}
inline V normal(const Scene&s,V p){F e=s.eps*1.5f;V a(e,-e,-e),b(-e,-e,e),c(-e,e,-e),g(e,e,e);return norm(a*s.map(p+a).d+b*s.map(p+b).d+c*s.map(p+c).d+g*s.map(p+g).d);}
inline V cosdir(V n,Rng&r){F u=r.f()*2-1,p=r.f()*6.2831853f,q=sqrtf(max(0.f,1-u*u));return norm(n+V(q*cosf(p),q*sinf(p),u)*.999f);}
inline V radiance(const Scene&s,V o,V d,Rng&r,bool&hit,int depth){F t;int m;if(!trace(s,o,d,t,m)){hit=false;return s.L.sky(d);}hit=true;V p=o+d*t,n=normal(s,p);if(dot(n,d)>0)n=n*-1.f;Mat k=s.mat(m,p,n);V q=p+n*(s.eps*4),c=k.emit;
 V sd=norm(s.L.sun+V(r.f()-.5f,r.f()-.5f,r.f()-.5f)*s.L.soft*2);F nl=dot(n,sd);F tt;int mm;bool lit=false;if(nl>0){lit=!trace(s,q,sd,tt,mm);if(lit)c=c+k.alb*s.L.sunc*nl*(1-k.metal);}else if(k.trans>0)c=c+k.alb*k.alb*s.L.sunc*(-nl*k.trans);
 if(s.extra)c=c+s.extra(p,n,k.alb);
 F fr=k.spec+(1-k.spec)*powf(1-max(0.f,-dot(n,d)),5)*(k.spec>0?1:0)*(1-k.rough*.7f);
 if(lit&&k.spec>0){V h=norm(sd-d);F sh=2/(k.rough*k.rough*k.rough*k.rough+1e-3f);c=c+(k.metal>.4f?k.alb:V(1))*s.L.sunc*(powf(max(0.f,dot(n,h)),sh)*(sh+2)*.04f*max(k.spec,.04f));}
 if(depth<=0)return c+k.alb*s.L.sky(n)*.35f;bool h2;
 if(r.f()<clampf(max(fr,k.metal*.7f),0,.95f)){V rd=d-n*(2*dot(d,n));rd=norm(rd+V(r.f()-.5f,r.f()-.5f,r.f()-.5f)*(k.rough*k.rough*1.6f));if(dot(rd,n)<0)return c;V e=radiance(s,q,rd,r,h2,depth-1);return c+(k.metal>.4f?k.alb:V(1))*V(min(e.x,6.f),min(e.y,6.f),min(e.z,6.f));}
 V e=radiance(s,q,cosdir(n,r),r,h2,depth-1);return c+k.alb*e*(1-k.metal);}
inline F tone(F v){v*=.82f;v=(v*(2.51f*v+.03f))/(v*(2.43f*v+.59f)+.14f);return powf(clampf(v),1/2.2f);}
inline void savePam(const string&f,int W,int H,const std::vector<uint8_t>&b){FILE*o=fopen(f.c_str(),"wb");fprintf(o,"P7\nWIDTH %d\nHEIGHT %d\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n",W,H);fwrite(b.data(),1,b.size(),o);fclose(o);}
inline void parallel(int n,std::function<void(int)> f){std::atomic<int> k{0};std::vector<std::thread> T;for(int i=0;i<4;i++)T.emplace_back([&]{int j;while((j=k++)<n)f(j);});for(auto&t:T)t.join();}
inline void render(const Scene&s,const string&name,int W,int H,int spp,bool raw=false){std::vector<uint8_t> out(W*H*4);V f=norm(s.look-s.eye),R=norm(cross(f,s.up)),Up=cross(R,f);F px=s.half*2/W;
 parallel(H,[&](int j){for(int i=0;i<W;i++){Rng r(j*W+i+17);V c(0);int a=0;for(int k=0;k<spp;k++){F x=(i+r.f()-W*.5f)*px,y=(H*.5f-j-r.f())*px;V o=s.eye+R*x+Up*y;bool h;V e=radiance(s,o,f,r,h,2);if(h){a++;c=c+V(min(e.x,8.f),min(e.y,8.f),min(e.z,8.f));}if(k==7&&!a)break;}V dc(0);F da=0;{V o=s.eye+R*((i+.5f-W*.5f)*px)+Up*((H*.5f-j-.5f)*px);F t=1e9;int m;bool h=trace(s,o,f,t,m);for(auto&d:s.discs){F dn=dot(f,d.n);if(fabsf(dn)<1e-4)continue;F td=dot(d.c-o,d.n)/dn;if(h&&td>t)continue;F q=len(o+f*td-d.c)/d.r;F al=d.a*sstep(1.015f,.985f,q)*(.55f+.45f*q)*(q>.9f?1.5f:1);if(al>0){dc=d.col;da=al;}}}
  uint8_t*q=&out[(j*W+i)*4];if(a){c=c*(1.f/a);q[0]=tone(c.x)*255;q[1]=tone(c.y)*255;q[2]=tone(c.z)*255;q[3]=min(255,a*255/spp);}if(da>0){F b=q[3]/255.f,o=da+b*(1-da);F g[3]={dc.x,dc.y,dc.z};for(int n=0;n<3;n++)q[n]=(g[n]*255*da+q[n]*b*(1-da))/o;q[3]=o*255;}}});savePam("out/"+name+".pam",W,H,out);printf("%s\n",name.c_str());fflush(stdout);}
