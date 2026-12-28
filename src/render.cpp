// Fixed memory software 3D pipeline. Right-handed world, camera depth positive after transform.
typedef unsigned int U;
typedef unsigned char B;
#define API extern "C" __attribute__((visibility("default")))
#define MAX 2600000
static U fb[MAX];static float depth[MAX];static U pool[22800000];static int cursor=1;
static int W,H;static float F;
inline float minf(float a,float b){return a<b?a:b;}
inline float maxf(float a,float b){return a>b?a:b;}
inline float cl(float a){return minf(1,maxf(0,a));}
inline float absf(float a){return __builtin_fabsf(a);}
inline float sqrtf_(float a){return __builtin_sqrtf(a);}
inline float lerp(float a,float b,float t){return a+(b-a)*t;}
inline int R(U c){return c&255;}inline int G(U c){return c>>8&255;}inline int D(U c){return c>>16&255;}
inline U rgb(int a,int b,int c){return (a|b<<8|c<<16)|0xff000000u;}
inline U col(float a,float b,float c){return rgb(minf(255,maxf(0,a)),minf(255,maxf(0,b)),minf(255,maxf(0,c)));}
inline U mix(U a,U b,int w){
 U x=a&0xff00ff,y=a&0xff00,z=b&0xff00ff,t=b&0xff00;
 return ((x+(((z-x)*w)>>8))&0xff00ff)|((y+(((t-y)*w)>>8))&0xff00)|0xff000000;
}
struct Texture{U*p;int w,h;};static Texture tex[16];
API U* reserve(int n){U*p=pool+cursor;cursor+=(n+3)>>2;return cursor<22800000?p:0;}
API U* texture(int i,int w,int h){U*p=reserve(w*h*4);tex[i]={p,w,h};return p;}
API int used(){return cursor*4;}
API U* pixels(){return fb;}
static float M[16];
API float* matrix(){return M;}
inline U sample(Texture t,float u,float v){
 float x=minf(t.w-1.01f,maxf(0,u*(t.w-1))),y=minf(t.h-1.01f,maxf(0,v*(t.h-1)));
 int i=x,j=y;U *p=t.p+i+j*t.w;int a=(x-i)*256,b=(y-j)*256;
 return mix(mix(*p,p[1],a),mix(p[t.w],p[t.w+1],a),b);
}
API void prepare(){
 for(int i=1;i<=2;i++){Texture t=tex[i];for(int j=0;j<t.w*t.h;j++){
 U c=t.p[j];int a=G(c),r=R(c),b=D(c);int k=minf(r,b)-a;
 if(k>110&&r>150&&b>165){t.p[j]=0;continue;}
 if(k>17){r-=k;b-=k;}
 t.p[j]=rgb(r,a,b);
 }}
 // Weather the terrain at two scales using CC0 ground samples.
 Texture t=tex[3];for(int y=0;y<2048;y++)for(int x=0;x<2048;x++){
 U &c=t.p[y*2048+x];if(D(c)>G(c)||D(c)>R(c)*1.6f)continue;
 Texture m=tex[G(c)>R(c)*1.08?4:5];
 U f=m.p[((x*4)&1023)+(((y*4)&1023)<<10)];
 float s=1+((R(f)+G(f)+D(f))/3.f-111)*.002;
 c=col(R(c)*s,G(c)*s,D(c)*s);
 }
}
inline float angle(float y,float x){
 float X=absf(x),Y=absf(y),z=minf(X,Y)/(maxf(X,Y)+1e-10f);
 float a=z*(.999866f+z*z*(-.3302995f+z*z*(.180141f-.085133f*z*z+.0208351f*z*z*z*z)));
 if(Y>X)a=1.57079633f-a;if(x<0)a=3.14159265f-a;return y<0?-a:a;
}
static float ct,alt;
static U rear[192*64];
API void capture(){
 for(int i=0;i<64;i++)for(int x=0;x<192;x++)rear[192*i+x]=fb[192*i+191-x];}
inline float haze(float d){float x=1+maxf(0,d-200)*.000032f;return 1-1/(x*x);}
inline U sea(float d){return mix(rgb(8,51,119),rgb(161,208,248),haze(d)*253);}

API void start(int w,int h,float focal,float clock,float height){
 W=w;H=h;F=focal;ct=clock;alt=height;
 // Inverse camera basis in M. Sample the celestial dome in 8-pixel spans.
 for(int y=0;y<H;y++){
 float s=(H*.5f-y)/F,u=0,v=0,gl=0;
 int i=y*W;float ys=M[4]*s-M[8],yt=M[5]*s-M[9],yz=M[6]*s-M[10];
 for(int x=0;x<W+8;x+=8){
 float t=(x-W*.5f)/F;float dx=M[0]*t+ys,dy=M[1]*t+yt,dz=M[2]*t+yz;
 float l=1/sqrtf_(t*t+s*s+1);
 float a=angle(dx,-dz)*.15915494f+.5f,b=.948f-.95f*angle(dy,sqrtf_(dx*dx+dz*dz))*.765f;
 float sun=maxf(0,(dx*.754f+dy*.592f-dz*.283f)*l);sun*=sun;sun*=sun;sun*=sun;sun*=sun;
 float glow=.35f*sun*sun+minf(1, maxf(0,(sun-.986f)*80));
 if(x>0){
 if(a-u>.5f)u+=1;if(a-u<-.5f)u-=1;
 for(int k=0;k<8&&x-8+k<W;k++,i++){
 float n=k*.125f,uu=lerp(u,a,n),vv=lerp(v,b,n);if(uu>1)uu--;if(uu<0)uu++;
 U c;
 if(vv>.948f){c=sea(maxf(3,height)*.727f/maxf(.00001f,vv-.948f));}
 else{
 float U0=uu<.5f?.015f+uu*.97f:.985f-(1-uu)*.97f;
 c=sample(tex[0],U0,vv);
 if(uu<.048f||uu>.952f)c=mix(c,sample(tex[0],1-U0,vv),int(128*(1-minf(uu,1-uu)/.048f)));
 if(vv<.29f)c=mix(c,rgb(10,62,132),cl((.29f-vv)*5)*255);
 if(vv>.89f)c=mix(c,rgb(161,208,248),cl((vv-.89f)/.058f)*255);
 }
 fb[i]=mix(c,0xffddfaff,cl(lerp(gl,glow,n))*256);depth[i]=0;
 }}
 u=a;v=b;gl=glow;
 }}
}
struct Pt{float x,y,z,u,v;};
struct SP{float x,y,z,u,v;};
static Pt V[320000];
static SP P[320000];
static int mode;static Texture tx;
static float lum,fx;
inline SP proj(Pt p){float z=1/p.z;return {p.x*F*z+W*.5f,H*.5f-p.y*F*z,z,p.u*z,p.v*z};}
inline Pt cut(Pt a,Pt b,float near){float t=(near-a.z)/(b.z-a.z);return {lerp(a.x,b.x,t),lerp(a.y,b.y,t),near,lerp(a.u,b.u,t),lerp(a.v,b.v,t)};}
inline int ceilI(float x){return (int)__builtin_ceilf(x);}
inline void raster(SP a,SP b,SP c,U color){
 if(a.y>b.y){auto t=a;a=b;b=t;}if(b.y>c.y){auto t=c;c=b;b=t;}if(a.y>b.y){auto t=a;a=b;b=t;}
 int y0=ceilI(maxf(0,a.y)),y1=ceilI(minf(H,c.y));
 if(y1<=y0)return;
 float dx=b.x-a.x,dy=b.y-a.y,ex=c.x-a.x,ey=c.y-a.y;
 float det=dx*ey-ex*dy;if(absf(det)<.00001f)return;
 float inv=1/det;
 float zx=((b.z-a.z)*ey-(c.z-a.z)*dy)*inv,zy=((c.z-a.z)*dx-(b.z-a.z)*ex)*inv;
 float ux=((b.u-a.u)*ey-(c.u-a.u)*dy)*inv,uy=((c.u-a.u)*dx-(b.u-a.u)*ex)*inv;
 float vx=((b.v-a.v)*ey-(c.v-a.v)*dy)*inv,vy=((c.v-a.v)*dx-(b.v-a.v)*ex)*inv;
 float left=ex/ey,s1=dx/(dy+1e-18f),s2=(c.x-b.x)/(c.y-b.y+1e-18f);
 for(int y=y0;y<y1;y++){
 float f=y-a.y,r=a.x+f*left,s=y<b.y?a.x+f*s1:b.x+(y-b.y)*s2;
 int x0=ceilI(maxf(0,minf(r,s))),x1=ceilI(minf(W,maxf(r,s)));
 float z=a.z+f*zy+(x0-a.x)*zx,u=a.u+f*uy+(x0-a.x)*ux,v=a.v+f*vy+(x0-a.x)*vx;
 for(int i=y*W+x0,j=y*W+x1;i<j;i++,z+=zx,u+=ux,v+=vx){
 if(z<=depth[i])continue;
 U out=color;
 if(mode==3){
 float d=1/z,aa=u*d,bb=v*d;
 U g=sample(tx,aa,bb);
 bool water=D(g)>R(g)*1.68f&&G(g)>R(g)*1.32f;
 float air=haze(d);
 if(water){
 int x=(int)(aa*121000+ct*6),y=(int)(bb*218000-ct*9);
 float k=G(tex[4].p[(x&1023)+(y&1023)*1024])*.0023f-.22f;
 float swell=(G(tex[6].p[(int(aa*14600-ct*2)&511)+(int(bb*9900+ct*3)&511)*512])-128)*.00074f;
 float light=1+k*cl(1-d/5900)+swell*cl(1-d/13000);
 if(G(g)<94)g=mix(g,rgb(9,53,109),cl((94-G(g))*.03f)*190);
 g=col(R(g)*light,G(g)*light,D(g)*light);
 }else if(d<3600){
 U rock=tex[G(g)>R(g)+5?4:5].p[(int(aa*380000)&1023)+(int(bb*380000)&1023)*1024];
 float t=1+(G(rock)-105)*.0042f*(1-d/3600);
 g=col(R(g)*t,G(g)*t,D(g)*t);
 }
 U shade=sample(tex[6],aa*.80f+.10f,bb*.80f+.10f);
 int alpha=R(shade);
 if(alpha>4)g=mix(g,rgb(5,26,60),alpha*.42f);
 out=mix(g,rgb(161,208,248),air*249);
 float border=maxf(absf(aa-.5f),absf(bb-.5f));
 if(border>.438f)out=mix(out,sea(alt*d*sqrtf_(1+((aa-.5f)*(aa-.5f)+(bb-.5f)*(bb-.5f)))/maxf(alt,1)),cl((border-.438f)*16.13f)*256);
 }else if(mode==1||mode==2){
 float tu=u/z,tv=v/z;
 int x=int(cl(tu)*(tx.w-1)),yy=int(cl(tv)*(tx.h-1));
 U c1=tx.p[x+yy*tx.w];if(!c1)continue;
 if(x>0&&yy>0&&x+1<tx.w&&yy+1<tx.h){
 U *m=tx.p+x+yy*tx.w;
 if(m[1]&&m[tx.w]&&m[tx.w+1])c1=sample(tx,tu,tv);
 }
 float level=lum+fx*(tu-.5f);
 if(mode==1 && D(c1)>R(c1)+12 && D(c1)>G(c1)+8){
 float mask=cl((D(c1)-R(c1)-12)/38.f)*cl((D(c1)-G(c1)-8)/25.f);
 float mx=(tu-.402f)*5.12f,my=(tv-.081f)*9.85f;
 if(mx>=0&&mx<1&&my>=0&&my<1)c1=mix(c1,rear[int(mx*192)+192*int(my*64)],int(230*mask));
 else if(tv>.16f&&tv<.56f&&absf(tu-.5f)>.261f){
 float side=tu>.5f?1:-1;
 float u0=.5f-side*.27f+(tu-.5f-side*.335f)*2.12f;
 c1=mix(c1,rear[int(cl(u0)*191)+192*int(cl(.48f+(tv-.38f)*2.54f)*63)],int(155*mask));
 }
 }
 if(tu>.422f&&tu<.578f&&tv>.288f&&tv<.555f&&mode==1)level*=.88f;
 if(G(c1)>R(c1)*1.5f)level=1;
 out=col(R(c1)*level,G(c1)*level,D(c1)*level);
 }else if(mode==7||mode==8){
 int x=int(cl(u/z)*(tx.w-1)),yy=int(cl(v/z)*(tx.h-1));
 U k=tx.p[x+yy*tx.w];int alpha=(k>>24);
 if(alpha==0)continue;
 fb[i]=mix(fb[i],k,alpha*(color&255)>>8);continue;
 }else if(mode==9){out=mix(fb[i],color,color>>24);fb[i]=out;continue;}
 else if(mode==15){
 float t=.763f+.37f*(color&255)/104.f;
 out=col(R(color)*t,G(color)*t,D(color)*t);
 }
 else if(mode==14){
 U k=tx.p[(int(u/z*512)&511)+((int(v/z*512)&511)<<9)];
 float s=R(k)*.00488f;
 out=col(R(color)*s,G(color)*s,D(color)*s);
 }
 else if(mode==13){
 U k=tx.p[(int(u/z*1024)&1023)+((int(v/z*1024)&1023)<<10)];
 float s=(R(k)+41)*.00394f*lum;
 if((color>>24)<158)s=.84f;
 out=col(R(color)*s+fx,G(color)*s+fx,D(color)*s+fx);
 }
 else if(mode>=11){
 U c1=sample(tx,u/z,v/z);out=col(R(c1)*R(color)*.005f,G(c1)*G(color)*.005f,D(c1)*D(color)*.005f);
 }
 depth[i]=z;fb[i]=out;
 }}}
API void draw(float*verts,int count,U*tris,int n,int texId,float light,float side){
 mode=texId;tx=tex[texId];lum=light;fx=side;
 float near=(mode==1||mode==2||mode==10||mode==11||mode==12)?.038f:.35f;
 for(int i=0;i<count;i++,verts+=5){
 float x=verts[0],y=verts[1],z=verts[2];
 Pt p={x*M[0]+y*M[4]+z*M[8]+M[12],x*M[1]+y*M[5]+z*M[9]+M[13],-(x*M[2]+y*M[6]+z*M[10]+M[14]),verts[3],verts[4]};
 V[i]=p;if(p.z>=near)P[i]=proj(p);
 }
 for(int j=0;j<n;j++,tris+=4){
 int A=tris[0],B=tris[1],C=tris[2];U col=tris[3];
 if(V[A].z<near&&V[B].z<near&&V[C].z<near)continue;
 if(V[A].z>=near&&V[B].z>=near&&V[C].z>=near){
 SP a=P[A],b=P[B],c=P[C];
 if((a.x<0&&b.x<0&&c.x<0)||(a.x>=W&&b.x>=W&&c.x>=W)||(a.y<0&&b.y<0&&c.y<0)||(a.y>=H&&b.y>=H&&c.y>=H))continue;
 raster(a,b,c,col);
 }else{
 Pt t[3]={V[A],V[B],V[C]};SP q[4];int k=0;
 for(int i=0;i<3;i++){Pt a=t[i],b=t[(i+1)%3];if(a.z>=near)q[k++]=proj(a);if((a.z>=near)!=(b.z>=near))q[k++]=proj(cut(a,b,near));}
 if(k>=3)raster(q[0],q[1],q[2],col);if(k==4)raster(q[0],q[2],q[3],col);
 }}
}
