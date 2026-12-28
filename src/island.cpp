// Offline height and albedo bake, 32 km square. Row zero faces north.
#include <cmath>
#include <algorithm>
#include <cstdio>
#include <cstdint>
using namespace std;
constexpr int N=2048;
float H[N][N];
float sat(float v){return clamp(v,0.f,1.f);}
float mix(float a,float b,float x){return a+(b-a)*x;}
float sm(float t){t=sat(t);return t*t*(3-2*t);}
float hash(int x,int y){
 uint32_t s=x*374761393u+y*668265263u;s=(s^(s>>13))*1274126177u;return (s^(s>>16))*(2./4294967296.)-1;
}
float n(float x,float y){int i=floor(x),j=floor(y);float a=sm(x-i),b=sm(y-j);return mix(mix(hash(i,j),hash(i+1,j),a),mix(hash(i,j+1),hash(i+1,j+1),a),b);}
float f(float x,float y,int k=6){float a=1,t=0;for(int i=0;i<k;i++){t+=a*n(x,y);a*=.51;float u=x*1.67-y*1.22;y=y*1.67+x*1.22;x=u;}return t;}
float calc(float x,float z){
 float d=f(x*.00069,z*.00069)*460;
 auto hill=[&](float a,float b,float w,float h){return (1-hypotf((x-a)/w,(z-b)/h))*min(w,h);};
 float rim=max({hill(-4500,-800,4450,10600),hill(-6500,-6000,4900,5100),hill(3600,-8600,4800,2700),hill(6400,-5300,2200,4300),hill(9050,650,1600,3200),hill(3700,9700,2100,1400),hill(9000,-10300,1900,1700)})+d;
 float r=0,amp=1,X=x*.00032+f(x*.0008,z*.0008,4)*.24,Y=z*.00032+f(z*.0008,x*.0008,4)*.25;
 for(int l=0;l<8;l++){float v=1-abs(n(X,Y));r+=amp*v*v;float p=1.69*X+1.23*Y;Y=1.69*Y-1.23*X;X=p;amp*=.54;}
 float y=rim<0?max(-140.f,rim*.19f):rim*.062+powf(rim/3700,1.37f)*(975*r+70)*sm(rim/1150);
 float flat=sm((2100-abs(z-1100))/360)*sm((1050-abs(x+500))/420);
 return mix(y,clamp(7.f-x*.055f,-120.f,9.f),flat);
}
struct C{float r,g,b;C operator*(float v){return {r*v,g*v,b*v};} C operator+(C a){return{a.r+r,a.g+g,a.b+b};}};
C blend(C a,C b,float v){return a*(1-sat(v))+b*sat(v);}
int main(){
 #pragma omp parallel for
 for(int i=0;i<N;i++)for(int j=0;j<N;j++)H[i][j]=calc((j-N/2)*15.625,(i-N/2)*15.625);
 FILE* out=fopen("dist/height.bin","wb");
 for(int i=0;i<N;i+=4)for(int j=0;j<N;j+=4){short a=round(H[i][j]*8);fwrite(&a,2,1,out);}fclose(out);
 printf("P6\n%d %d\n255\n",N,N); 
 for(int i=0;i<N;i++)for(int j=0;j<N;j++){
 float h=H[i][j],dx=(H[i][min(N-1,j+1)]-H[i][max(0,j-1)])/31,dz=(H[min(N-1,i+1)][j]-H[max(0,i-1)][j])/31;
 float sl=hypotf(dx,dz),v=f(i*.016,j*.016,5),q=f(j*.143,i*.143,4),m=hash(i,j);
 C c;
 if(h<=0){c=blend({15,61,112},{9,133,156},(h+140)/100);c=blend(c,{51,216,203},(h+60)/45);c=blend(c,{183,244,223},(h+16)/15);c=c*(1+(.09*v+.088*q+.04*m)*sat((h+135)/100));}
 else{
 c=blend({39,89,44},{141,159,68},.45+.32*v+.23*q);
 c=blend(c,{25,82,52},sat(.5+v*.45-q*.6)*.8);
 c=blend(c,{133,121,102},(sl-.49+v*.09)*2.1+h*.00034);
 c=blend(c,{225,213,167},(6-h)/3);
 float light=clamp((.72f-dx*.68f+dz*.17f)/sqrtf(1+sl*sl),-.14f,1.f),occ=0;
 for(int k=2;k<190 && j+k<N && i>k/4;k+=1+k/8)occ=max(occ,(H[i-k/4][j+k]-h)/k);
 c=c*((.53+.68*light-.33*sm((occ-13)/5))*(1+.11*q+.13*m));
 }
 for(float v:{c.r,c.g,c.b})putchar(clamp(int(v),0,255));
 }
}
