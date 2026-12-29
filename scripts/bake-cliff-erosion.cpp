// Offline erosion on a fictional mountain relief shading grid, not game
// collision geometry. The input is a 1024² float32 metre heightfield.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <vector>
constexpr int N=1024, droplets=1000000;
uint32_t rng=48063;float random01(){rng=rng*1664525u+1013904223u;return (rng>>8)*0x1p-24f;}
float sat(float a){return std::clamp(a,0.f,1.f);}
float gate(float h){float t=sat((h-180)/450);return t*t*(3-2*t);}
struct Sample {float h,gx,gz;};
Sample sample(const std::vector<float>& h,float x,float z){
 int i=int(x),j=int(z);float u=x-i,v=z-j;int k=i+j*N;float a=h[k],b=h[k+1],c=h[k+N],d=h[k+N+1];
 return {a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v,(b-a)*(1-v)+(d-c)*v,(c-a)*(1-u)+(d-b)*u};
}
int main(int argc,char** argv){
 if(argc!=3)return 2;
 std::vector<float> h(N*N),flow(N*N,0);FILE* in=fopen(argv[1],"rb");if(!in)return 3;
 if(fread(h.data(),sizeof(float),h.size(),in)!=h.size())return 4;fclose(in);auto base=h;
 std::vector<int> allowed;
 for(int z=2;z<N-3;z++)for(int x=2;x<N-3;x++){int k=x+z*N;if(std::min({base[k],base[k+1],base[k+N],base[k+N+1]})>365)allowed.push_back(k);}
 if(allowed.empty())return 6;
 int active=0;double eroded=0,deposited=0;
 for(int droplet=0;droplet<droplets;droplet++){
  int cell=allowed[std::min(int(allowed.size())-1,int(random01()*allowed.size()))];
  float x=cell%N+random01(),z=cell/N+random01();
  if(gate(sample(base,x,z).h)<.001)continue;
  active++;float dx=0,dz=0,speed=1,water=1,sediment=0;
  for(int k=0;k<48&&water>.045;k++){
   int i=int(x),j=int(z);auto a=sample(h,x,z);auto orig=sample(base,x,z);
   float protect=gate(orig.h);if(protect<.001)break;
   dx=.38f*dx-.62f*a.gx;dz=.38f*dz-.62f*a.gz;
   float l=std::hypot(dx,dz);if(l<.0001f)break;dx/=l;dz/=l;
   float xx=x+dx,zz=z+dz;if(xx<2||zz<2||xx>=N-3||zz>=N-3)break;
   auto b=sample(h,xx,zz);float dh=b.h-a.h;
   float capacity=std::clamp(-dh*speed*water*.047f,.025f,4.2f);
   int id=i+j*N;flow[id]+=water;
   if(dh>0||sediment>capacity){
    float amount=std::min(sediment,dh>0?dh:(sediment-capacity)*.28f)*protect;
    float actual=std::min(amount,std::max(0.f,base[id]+14-h[id]));
    h[id]+=actual;sediment-=actual;deposited+=actual;
   }else{
    float amount=std::min({(capacity-sediment)*.13f,-dh,.34f})*protect,actual=0;
    for(int v=-1;v<=1;v++)for(int u=-1;u<=1;u++){
     float weight=(u==0&&v==0?.32f:((u==0||v==0)?.124f:.046f));
     int q=id+v*N+u;float er=std::min(amount*weight*gate(base[q]),std::max(0.f,h[q]-(base[q]-24)));
     h[q]-=er;actual+=er;
    }
    sediment+=actual;eroded+=actual;
   }
   speed=std::sqrt(std::clamp(speed*speed-dh*.10f,.02f,16.f));
   water*=.965f;x=xx;z=zz;
  }
 }
 FILE* out=fopen(argv[2],"wb");if(!out)return 5;
 fwrite(h.data(),sizeof(float),h.size(),out);fwrite(flow.data(),sizeof(float),flow.size(),out);fclose(out);
 printf("{\"droplets\":%d,\"active\":%d,\"eroded\":%.3f,\"deposited\":%.3f}\n",droplets,active,eroded,deposited);
}
