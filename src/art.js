import {V,Q,vec,pi,random,sat,clamp} from './sim.js'
import {Matrix4} from 'three'
export const rgb=(r,g,b,a=255)=>Math.floor(clamp(r,0,255))|Math.floor(clamp(g,0,255))<<8|Math.floor(clamp(b,0,255))<<16|a<<24
export const tint=(c,t)=>rgb((c&255)*t,((c>>8)&255)*t,((c>>16)&255)*t)
export const color=(x)=>rgb(x>>16,x>>8&255,x&255)
export class Mesh{
 constructor(){this.v=[];this.t=[]}
 point(x,y,z,u=0,v=0){this.v.push(x,y,z,u,v);return this.v.length/5-1}
 tri(a,b,c,k){this.t.push(a,b,c,k)}
 quad(a,b,c,d,k){this.tri(a,b,c,k);this.tri(c,d,a,k)}
 grid(n,m,fn,c=-1){
 let start=this.v.length/5
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
 let u=i/n,v=j/m,p=fn(u,v,i,j),k=this.point(...p,...(p.length===3?[u,v]:[]))
 if(j&&i)this.quad(k-n-2,k-n-1,k,k-1,typeof c==='function'?c(u,v,i,j):c)
 }return this}
 face(a,b,c,d,k,uv=1){
 this.quad(this.point(...a,0,0),this.point(...b,uv,0),this.point(...c,uv,uv),this.point(...d,0,uv),k)}
 box(x,y,z,w,h,d,c){
 let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,k=y-h/2,t=y+h/2
 this.face([a,t,l],[b,t,l],[b,t,r],[a,t,r],c)
 this.face([a,k,l],[b,k,l],[b,k,r],[a,k,r],tint(c,.38))
 this.face([a,t,l],[a,t,r],[a,k,r],[a,k,l],tint(c,.48))
 this.face([b,t,l],[b,t,r],[b,k,r],[b,k,l],tint(c,.94))
 this.face([a,t,r],[b,t,r],[b,k,r],[a,k,r],tint(c,.69))
 this.face([a,t,l],[b,t,l],[b,k,l],[a,k,l],tint(c,.79))
 }
 bake(r,mode=0){
 let a=r.reserve(this.v.length*4),b=r.reserve(this.t.length*4)
 if(!a||!b||this.v.length>1600000)throw Error('Scene buffer full')
 new Float32Array(r.memory.buffer,a,this.v.length).set(this.v)
 new Uint32Array(r.memory.buffer,b,this.t.length).set(this.t)
 return {a,b,count:this.v.length/5,n:this.t.length/4,mode}
 }
}
function paint(m,r,fin=false){
 // Project panel lines in metres, continuously across the lofted shells.
 for(let i=0;i<m.v.length;i+=5){
 let x=m.v[i],y=m.v[i+1],z=m.v[i+2]
 m.v[i+3]=(fin?y:x+.19*y)*.118+.39
 m.v[i+4]=z*.117+.45
 }
 return m.bake(r,13)}
function skin(m,rings,k,steps=24,offset=0,metal=0){
 m.grid(steps,rings.length-1,(u,v,i,j)=>{
 let [z,w,h,y,x=offset]=rings[j],a=2*pi*u;return [x+w*Math.sin(a),y+h*Math.cos(a),z]
 },(u,v,i,j)=>{let a=(i-.5)*pi*2/steps
 let paint=tint(k,(.77+.142*Math.cos(a)+.045*Math.sin(a)+.026*Math.cos(2*a)+(j%2)*.021)*(metal&&i%2?.74:1))
 return k===color(0x497186)?(paint&0xffffff)|0x66000000:paint})
}
function wing(m,path,c,thickness=.12){
 let bot=path.map(([x,y,z])=>[x,y-thickness,z])
 for(let i=1;i<path.length-1;i++){m.tri(...[path[0],path[i],path[i+1]].map(p=>m.point(...p)),c);m.tri(...[bot[0],bot[i],bot[i+1]].map(p=>m.point(...p)),tint(c,.59))}
 for(let i=0;i<path.length;i++){let j=(i+1)%path.length;m.face(path[i],path[j],bot[j],bot[i],tint(c,.72))}
}
export function aircraft(r,h){
 let back=new Mesh,body=new Mesh,wingParts=[],engines=[],missiles=[],tail=[],c=color(h?0xb6bfc3:0x9ca9b9),dk=color(0x243344),steel=color(0x5a5552),red=color(h?0xffbe28:0xdb122b)
 let l=h?.915:1,span=h?6.6:9.55,d=h?.93:1.55
 skin(body,[[-10.6*l,.024,.024,-.1],[-9.5*l,.34,.32,-.05],[-8.3*l,.59,.56,0],[-7.6*l,.68,.67,0],[-6,.81,.82,.02],[-4,.91,.92,0],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],c,32)
 skin(body,[[-8.2,.06,.02,.57],[-7,.56,.14,.67],[-4,.78,.24,.87],[-2.2,.49,.20,.99],[-1.4,.15,.09,1]],dk)
 skin(body,[[-7.36,.1,.04,.79],[-6.85,.45,.48,.87],[-6.2,.61,.7,.87],[-5.65,.635,.77,.88],[-4.5,.65,.76,.9],[-3.65,.61,.66,.94],[-2.65,.44,.49,.97],[-1.85,.1,.1,1.08]],color(0x497186),32)
 for(let [z,w,hh] of [[-6.3,.61,.71],[-4.72,.66,.77],[-3.1,.56,.58]])skin(body,[[z-.045,w,hh,.91],[z+.045,w,hh,.91]],dk)
 body.box(0,1.68,-5.7,.07,.02,.91,color(0xe4f6ff))
 for(let a of [-1,1]){
 let x=a*d
 skin(body,[[-3.4,.69,.58,-.38,x*.95],[-2.95,.84,.76,-.38,x],[0,.96,.96,-.24,x],[3,.95,.94,-.15,x],[5.5,.86,.92,-.13,x],[6.4,.8,.82,-.1,x],[7,.76,.78,-.1,x]],c)
 body.box(x,-.37,-3.4,1.43,1.38,.71,c);body.box(x,-.37,-3.77,1.24,1.13,.05,color(0x111722))
 skin(body,[[6.2,.82,.84,-.09],[6.5,.85,.85,-.09],[7.25,.78,.78,-.09],[7.55,.8,.8,-.09],[8.25,.635,.635,-.09],[8.26,.575,.575,-.09]],steel,32,x,1)
 skin(body,[[8.22,.58,.58,-.09],[8.26,.55,.55,-.09],[8.27,0,0,-.09]],color(0x231815),32,x)
 let fin=new Mesh
 function finpt(z,y,off=0){return [x+a*(.15+y*(h?.39:.18)+off),y,z]}
 let p=[finpt(2.1,.5),finpt(5.77,4.32),finpt(7.7,4.37),finpt(6.76,.49)]
 fin.face(...p,tint(c,.7))
 let inner=[finpt(2.1,.5,-.106),finpt(5.77,4.32,-.081),finpt(7.7,4.37,-.081),finpt(6.76,.49,-.106)]
 fin.face(...inner,dk)
 for(let j=0;j<4;j++)fin.face(p[j],p[(j+1)%4],inner[(j+1)%4],inner[j],tint(c,.69))
 fin.face(finpt(2.77,1.15,.01),finpt(5.8,4.22,.01),finpt(7.59,4.26,.01),finpt(6.84,1.3,.01),dk)
 for(let off of [-.113,.018]){
 fin.face(finpt(5.42,3.8,off),finpt(5.77,4.33,off),finpt(7.73,4.38,off),finpt(7.6,3.85,off),red)
 fin.face(finpt(3.83,2.1,off),finpt(4.05,2.34,off),finpt(7.41,3.63,off),finpt(7.39,3.44,off),red)
 fin.face(finpt(3.68,1.91,off),finpt(3.79,2.01,off),finpt(7.4,3.35,off),finpt(7.38,3.24,off),color(0xfafafa))}
 for(let off of [-.118,.022]){
 let emblem=(z,y)=>finpt(z,y,off)
 fin.face(emblem(5,2.38),emblem(5.48,3.56),emblem(5.83,3.58),emblem(5.33,2.4),color(0xfff1de))
 fin.face(emblem(5.6,2.58),emblem(6,3.54),emblem(6.34,3.54),emblem(5.93,2.57),color(0xfff1de))}
 tail.push(paint(fin,r,true))
 wing(body,[[(d+.72)*a,.15,4.1],[4.87*a,-.25,7.3],[4.91*a,-.24,8.5],[(d+.7)*a,.04,8.54],[(d+.57)*a,.02,7.4]],tint(c,.86))
 wing(body,[[.5*a,.42,h?-6.5:-5.2],[a*(h?2.45:3.88),.51,.3],[3.1*a,.35,4.4],[.5*a,.37,4]],tint(c,.94))
 let w=new Mesh,L=span-2.1,e=h?2.36:2.55,tip=e+1.51
 wing(w,[[0,.47,-.74],[a*L,.27,e],[a*L,.27,tip],[a*L*.23,.42,3.73],[0,.45,4.26]],c,.15)
 w.face([0,.48,-.75],[a*L,.28,e],[a*L,.28,e+.14],[0,.48,-.45],tint(c,.76))
 w.face([a*.3,.48,3.15],[a*(L-.12),.29,tip-.48],[a*(L-.12),.29,tip-.38],[a*.3,.48,3.24],tint(c,.51))
 w.face([a*(L-.37),.31,e-.09],[a*L,.29,e],[a*L,.29,tip],[a*(L-.37),.31,tip-.02],red)
 w.box(a*L,.22,e+.48,.1,.08,.28,color(a>0?0x11ff80:0xff2200))
 for(let j of [.42,.69,.88]){
 let p=Math.abs(j)
 w.face([a*L*p,.54-p*.2,-.68+p*3.29],[a*L*(p+.006),.54-p*.2,-.68+p*3.29],[a*L*(p+.006),.54-p*.2,3.32+p*.28],[a*L*p,.54-p*.2,3.32+p*.28],tint(c,.54))}
 // Inspection marks, warning chevrons, segmented slats, national-style
 // geometric roundels and a navigation lamp on each swept wing.
 let line=(x,z,u,v,width,col,y=.065)=>{
  let h=(x)=>.475-.2*x/L+y
  w.face([a*x,h(x),z],[a*u,h(u),v],[a*u,h(u),v+width],[a*x,h(x),z+width],col)
 }
 for(let n=0;n<3;n++)line(.78+n*.23,.8+n*.11,.975+n*.23,.87+n*.11,.075,color(0xe4cc82))
 line(.48,2.77,L-.2,tip-.67,.029,color(0x374553))
 line(.37,2.86,L-.2,tip-.58,.024,color(0xc3c6c3))
 for(let i=0;i<5;i++){
  const t=.14+i*.152
  line(L*t,-.34+3.28*t,L*(t+.13),-.34+3.28*(t+.13),.04,color(0x394659))
 }
 for(let i=0;i<3;i++)line(L-1.43+i*.16,e-.41,L-1.32+i*.16,e-.353,.058,color(0x343a3b))
 const cx=L*.60,cz=h?2.36:2.39
 line(cx-.95,cz-.13,cx+.95,cz-.13,.26,color(0x374350),.076)
 for(let [r1,r2,z,k] of [[.46,.46,.085,0x354350],[.345,.135,.094,0xdbe0db]]){
  let mid=w.point(a*cx,.475-.2*cx/L+z,cz)
  let ring=[]
  for(let i=0;i<10;i++){
    let t=i*pi/5,r=i%2?r2:r1,x=cx+Math.sin(t)*r
    ring.push(w.point(a*x,.475-.2*x/L+z,cz-Math.cos(t)*r))
  }
  for(let i=0;i<10;i++)w.tri(mid,ring[i],ring[(i+1)%10],color(k))
 }
 wingParts.push(paint(w,r))
 // Ring petals and the dark circumferential nozzle bands.
 for(let [z,t] of [[6.56,.848],[7.34,.807],[7.62,.8],[8.18,.679]]){
  skin(body,[[z,t,t,-.09],[z+.062,t-.003,t-.003,-.09]],color(0x302d31),32,x)
 }
 for(let i=0;i<24;i++){
   let pt=(t,r,z)=>[x+Math.sin(t)*r,-.09+Math.cos(t)*r,z]
   let t=i*pi/12
   body.face(pt(t,.841,7.53),pt(t+.232,.841,7.53),pt(t+.224,.66,8.26),pt(t+.018,.66,8.26),tint(steel,.83+.27*Math.cos(t)))
 }
 let motor=new Mesh()
 skin(motor,[[8.26,.545,.545,-.09],[8.29,.438,.438,-.09]],color(0xe35014),30,x)
 skin(motor,[[8.29,.42,.42,-.09],[8.3,.22,.22,-.09],[8.31,0,0,-.09]],color(0xb43011),30,x)
 for(let n=0;n<22;n++){
  let pt=(r,angle)=>[x+Math.sin(angle)*r,-.09+Math.cos(angle)*r,8.319]
  let t=n*2*pi/22
  motor.face(pt(.408,t),pt(.408,t+.083),pt(.09,t+.13),pt(.09,t),color(0xe6651e))
 }
 engines.push(motor.bake(r))
 
 let m=new Mesh
 skin(m,[[-2,.01,.01,0],[-1.56,.127,.127,0],[1.54,.127,.127,0],[1.63,.085,.085,0]],color(0xf6f5eb),10)
 m.box(0,0,1.19,.7,.03,.44,dk);m.box(0,0,1.18,.03,.63,.4,dk)
 missiles.push(m.bake(r))
 }
 skin(back,[[-3.9,.75,.9,.03],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],c,32)
 for(let a of [-1,1]){
  skin(back,[[-2.8,.85,.77,-.32],[0,.96,.96,-.24],[3,.95,.94,-.15],[5.5,.86,.92,-.13],[6.4,.8,.82,-.1],[7.2,.74,.72,-.1]],c,24,d*a)
  wing(back,[[.5*a,.42,-3.6],[a*(h?2.45:3.88),.51,.3],[3.1*a,.35,4.4],[.5*a,.37,4]],tint(c,.94))
  for(let m of [back,body]){
   m.face([.14*a,1.043,-1.7],[.55*a,.925,-1.55],[.6*a,.852,2],[.13*a,.86,2],tint(c,.85))
   for(let j=0;j<7;j++){
    let z=1.45+j*.155
    m.face([1.13*a,.769,z],[1.77*a,.813,z],[1.77*a,.813,z+.073],[1.13*a,.769,z+.073],tint(c,.38))}
   m.box(.64*a,.875,-1.28,.074,.07,2.74,tint(c,.86))
   m.box(.788*a,.724,3.54,.063,.071,3.23,tint(c,.62))
   m.box(.16*a,.69,4.9,.055,.052,1.6,dk)
  }
 }
 return {back:paint(back,r),body:paint(body,r),engines,w:wingParts,tail,missiles,span,d}
}
export function environment(r,heights,ground){
 const chunks=[],rand=random(322),base=color(0xe5e2d6)
 for(let i=0;i<16;i++)for(let j=0;j<16;j++){
 let z0=i*32-256,x0=j*32-256,m=new Mesh,peak=0,floor=0
 for(let x=0;x<=32;x++)for(let z=0;z<=32;z++){
 let H=heights[Math.min(511,z0+z+256)*512+Math.min(511,x0+x+256)]/8
 peak=Math.max(peak,H);floor=Math.min(floor,H)}
 let n=peak===0?2:32
 m.grid(n,n,(u,v,x,z)=>{
 let X=x*(32/n)+x0,Z=z*(32/n)+z0
 return [X*62.5,Math.max(0,heights[Math.min(511,Z+256)*512+Math.min(511,X+256)]/8),Z*62.5,(X+256)/512,(Z+256)/512]})
 let baked=m.bake(r,3),lod=baked
 if(n>4){
 let l=new Mesh(),N=n+1
 // Retain every boundary edge so adjacent tiles share identical vertices.
 for(let X=0;X<n;X+=4)for(let Z=0;Z<n;Z+=4){
 let k=X+N*Z,center=k+2+2*N
 for(let i=0;i<4;i++){let p=k+i
 if(!Z)l.tri(p,p+1,center,-1)
 if(Z+4===n)l.tri(p+4*N+1,p+4*N,center,-1)
 if(!X)l.tri(k+(i+1)*N,k+i*N,center,-1)
 if(X+4===n)l.tri(k+i*N+4,k+(i+1)*N+4,center,-1)}
 if(Z)l.tri(k,k+4,center,-1)
 if(X)l.tri(k+4*N,k,center,-1)
 if(Z+4<n)l.tri(k+4*N+4,k+4*N,center,-1)
 if(X+4<n)l.tri(k+4,k+4*N+4,center,-1)}
 lod={...baked,b:r.reserve(l.t.length*4),n:l.t.length/4}
 new Uint32Array(r.memory.buffer,lod.b,l.t.length).set(l.t)}
 chunks.push({p:vec(x0*62.5+1000,peak*.5,z0*62.5+1000),radius:Math.hypot(1415,peak*.5),m:baked,lod})
 }
 let detailRand=random(5335),town=new Mesh,shade=new Mesh,plants=new Mesh,street=new Mesh,palms=new Mesh
 function road(x,z,w,d,k=0x535b63,h=9.6){
 street.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>street.point(x+u*w/2,h,z+v*d/2,(x+u*w/2)*.041,(z+v*d/2)*.041)),color(k))}
 function block(x,z,w,h,d,c=base){
 let y=ground(x,z);town.box(x,y+h/2,z,w,h,d,c)
 let u=x-w/2,v=z+d/2
 let top=y+h
 // Roof membrane, perimeter coping, utility boxes and edge shadows.
 let roof=detailRand()
 road(x,z,w-.44,d-.44,h>48?0xe9e5d7:roof<.18?0xa35e41:roof<.37?0x89969a:roof<.62?0xd4c59f:0xc9c5bb,top+.13)
 if(h<48&&roof>.42){
  for(let j=0;j<3;j++){
   let at=x+w*.17+j*1.98
   town.box(at,top+.34,z-d*.25,1.88,.28,4.35,color(0xcfd2d3))
   town.box(at,top+.51,z-d*.25,1.7,.15,4.18,color(0x28455a))
  }
 }
 if(h>12){
  for(let j=0;j<4;j++)town.box(x-w*.33+j*2.15,top+.69,z+d*.33,1.62,1.13,1.29,color(0xb7b9b8))
  town.box(x-w*.37,top+2.6,z,.143,5,.143,color(0x777879))
 }
 for(let j of [-1,1])town.box(x+j*(w*.5-.25),top+.32,z,.44,.69,d,tint(c,1.07))
 town.box(x,top+.55,z+d*.19,w*.138,1.32,d*.23,tint(c,.85))
 town.box(x,top+1.23,z+d*.19,w*.11,.092,d*.18,color(0x536069))
 town.box(x-w*.27,top+.44,z-d*.27,3,1.12,2.71,color(0xa6a6a4))
 shade.face([u+.08,y+.54,v],[u+.08,y+.54,v-d],[u-h*.98,y+.54,v-d+h*.45],[u-h*.98,y+.54,v+h*.45],rgb(8,19,32,115))
 for(let a of [-1,1]){
  town.box(x+a*(w*.5+.09),y+2.1,z,.23,1.94,d*.84,color(0x263e50))
  town.box(x,y+2.1,z+a*(d*.5+.08),w*.88,1.96,.21,color(0x293d49))
 }
 shade.face([u,y+.6,v],[u+w,y+.6,v],[u+w-h*.98,y+.6,v+h*.45],[u-h*.98,y+.6,v+h*.45],rgb(8,19,32,115))
 if(h>12){
 for(let f=4;f<h-1;f+=3.8){
 town.box(x,y+f,z,w+.26,h>48?2.24:1.75,d+.26,color(h>48?0x8d9ba4:0x567388))
 if(h>48){
 for(let a of [-1,1]){
  town.box(x+a*(w*.5+.08),y+f-1.42,z,.87,.49,d+.95,color(0xffffeb))
  town.box(x,y+f-1.42,z+a*(d*.5+.08),w+.75,.49,.87,color(0xffffeb))
 }
 }}
 town.box(x,y+h+.6,z,w*.23,1.3,d*.4,tint(c,.83))
 for(let a of [-1,1]){
   for(let t=-d/2+.5;t<=d/2;t+=4.2)town.box(x+a*(w/2+.17),y+h/2,z+t,.34,h,.59,c)
   for(let t=-w/2+.5;t<=w/2;t+=4.8)town.box(x+t,y+h/2,z+a*(d/2+.14),.74,h,.34,c)
   if(h>48){
    town.box(x+a*(w*.5-.05),y+h/2,z-.5*d+.7,1.4,h+1.8,2.3,color(0xffe7a3))
    town.box(x,y+h-2.7,z+a*(d*.5+.47),w+1.4,4.65,.88,color(0xece6d6))
    town.box(x,y+h-2.1,z+a*(d*.5+1),6,1.72,.24,color(0xc05c36))
   }
 }}
 }
 // Parallel taxiway, exits, hangar aprons, touchdown zones and rubber marks.
 road(-602,1040,68,2820,0x867e70,9.3)
 road(-602,1040,62,2820,0x41444a)
 road(-507,1040,18,2730,0x5f6262,9.4)
 for(let z of [-280,40,630,1040,1530,1970,2350]){
  road(-546,z,79,18,0x626568,9.46)
  road(-545,z,77,.43,0xf7b849,9.68)
 }
 road(-507,1040,.55,2722,0xfedf5f,9.75)
 for(let a of [-1,1]){
  road(-602+8*a,1080,4.5,2420,0x393e43,9.72)
  for(let j=0;j<3;j++)for(let end of [-1,1]){
   road(-602+17*a,1040+end*(1090-j*156),j===0?6:3,j===0?51:26,0xf1f0eb,9.92)
  }
 }
 for(let z of [40,640,1530,2050]){
  road(-457,z,76,275,0x9d9c94,9.24)
  for(let k=-1;k<=1;k++){
   let t=z+78*k
   town.box(-445,15,t,41,12,51,color(0xa6aeae))
   town.box(-465.7,14,t,.8,10,46,color(0x344656))
   town.box(-445,21.13,t,42,.61,52,color(k===0?0x9daaad:0xd9d3c4))
   for(let j=0;j<4;j++)town.box(-445,21.52,t-19+j*12,32,.31,2,color(0x607481))
   road(-479,t,22,.58,0xffd350,9.8)
  }
 }
 for(let i=-325;i<2390;i+=68)road(-602,i,2.6,33,0xffffff,9.83)
 for(let i=-1;i<=1;i+=2){road(-602+i*29,1040,.9,2800,0xf6e9a1,10);for(let n=0;n<6;n++)road(-602+i*(3+4*n),2370,2,45,0xffffff,9.9)}
 for(let i=0;i<3;i++){
 let x=-391+128*i
 road(x,1100,18,2540,0xaba9a2,9.3);road(x,1100,14,2540,0x64666a,9.7)
 for(let z=-145;z<2350;z+=17)road(x,z,.22,6,0xffedb5,9.94)
 for(let k=0;k<15;k++){let z=-145+175*k
 road(-240,z,500,12,0x6f7073,9.81)
 road(x+36,z+87,46,149,0x9a9990,9.22)
 for(let k=0;k<8;k++){
  let X=x+11,Z=z+15+k*6
  road(X,Z,6,.26,0xf5ebca,9.8)
  if((i+k)%3===1)continue
  let c=color([0xe5e7db,0xb02f20,0x183e58,0x1d2124,0x208b80,0xb0bcc4][(k+i)%6])
  town.box(X,10.36,Z+2.1,4.7,1.2,2.4,c)
  town.box(X,11.02,Z+2.1,2.7,.5,2.22,color(0x233440))
  town.box(X,11.32,Z+2.1,1.78,.11,2.2,c)
 }
 for(let j=0;j<4;j++){
 let Z=z+24+j*39
 block(x+59,Z,25+rand()*39,4+rand()**3*29,21+rand()*10,tint(base,.68+rand()*.32))
 town.box(x+3,10.66,Z,2,1.4,4,color([0xf64222,0x28698b,0xeeeeee][j%3]))
 }}}
 block(-35,1245,32,91,73);block(-33,1170,33,32,55);block(-31,1309,28,21,32)
 // Waterfront pools, courtyards, footpaths and terraces.
 for(let z of [82,426,778,1245,1623,1950,2185]){
  road(6,z,57,79,0xdacdb6,10.01)
  road(8,z,25,54,0xfffaed,10.1)
  road(8,z,22,51,0x1ac7d9,10.17)
  for(let j=-3;j<=3;j++){
   town.box(26,10.42,z+j*8,3.8,.72,1.22,color(0xffefd8))
   town.box(30,11.58,z+j*8,.15,3,.15,color(0x55514b))
   town.box(30,13.07,z+j*8,3.2,.26,3.2,color(j%2?0xf35636:0xfff9d1))
  }
 }
 road(43,1100,3.8,2430,0xd8bc90,8.5)
 road(-65,1250,112,212,0xc1bcb2,9.34)
 for(let k=0;k<3300;k++){
 let x=rand()*3400-3350,z=rand()*7400-3200
 if(k<300){x=11+rand()*69;z=rand()*2500-150}
 if(k>=300&&k<725){x=-(k%3)*128-391+(k%2?9:-9);z=rand()*2460-117}
 let y=ground(x,z);if(y<3||k>=725&&x>-730&&x<10&&z>-320&&z<2500)continue
 let h=6+rand()*12
 if(k<725){
 let top=y+h,root=palms.point(x,top,z)
 palms.tri(root,palms.point(x+.3,y,z+.23),palms.point(x-.3,y,z-.23),color(0x58412b))
 palms.tri(root,palms.point(x+.22,y,z-.29),palms.point(x-.22,y,z+.29),color(0x70552b))
 for(let j=0;j<11;j++){
 let t=2.4*j+k,X=Math.cos(t)*h*(.29+.17*rand()),Z=Math.sin(t)*h*(.29+.17*rand())
 let a=palms.point(x+.54*X+.18*Z,top+h*.052,z+.54*Z-.18*X),b=palms.point(x+.54*X-.18*Z,top+h*.052,z+.54*Z+.18*X)
 let m=palms.point(x+X*.56,top+h*.129,z+Z*.56),end=palms.point(x+X,top-h*rand()*.32,z+Z)
 let c=color([0x6f9429,0x37591a,0x5b751c,0x83952e][j%4])
 palms.quad(root,a,m,b,c);palms.quad(m,a,end,b,tint(c,.66))
 let l=x-h*.75,r=z+.34*h
 shade.tri(shade.point(l,y+.78,r),shade.point(l+X*.54-Z*.21,y+.79,r+Z*.54+X*.21),shade.point(l+X,y+.78,r+Z),rgb(7,22,18,127))
 }
 shade.face([x-.38,y+.79,z-.2],[x+.38,y+.79,z+.2],[x-h*.75+.38,y+.79,z+h*.34],[x-h*.75-.38,y+.79,z+h*.34],rgb(7,21,14,103))
 continue}
 let a=plants.point(x,y+h,z),b=plants.point(x+.8,y,z),e=plants.point(x-.8,y,z)
 plants.tri(a,b,e,color(0x70552b))
 for(let j=0;j<6;j++){
 let f=j*pi/3,X=Math.cos(f)*h*.44,Z=Math.sin(f)*h*.44
 plants.tri(a,plants.point(x+X,y+h*.68,z+Z),plants.point(x+X*.57+Z*.38,y+h*1.08,z+Z*.57-X*.38),color(j%2?0x485f21:0x688330))}
 shade.face([x-2,y+.55,z-2],[x+2,y+.55,z+2],[x-h+3,y+.55,z+5],[x-h-5,y+.55,z+2],rgb(12,21,14,100))
 }
 // Broadleaf trees between residential rows. Crown facets use sun-facing
 // colour and share the same light-space shadow pass with the buildings.
 for(let i=0;i<910;i++){
  const X=-391+128*(i%3)+96,Z=detailRand()*2560-175
  let x=X+detailRand()*19,z=Z,y=ground(x,z)
  if((z+145)%175<11||(z+145)%175>167||y<5||x>-59&&Math.abs(z-1245)<140)continue
  let h=5+detailRand()*11,r=2+detailRand()*4
  let c=color([0x67902e,0x517722,0x324f20,0x48782d,0x738a26][i%5])
  let trunk=plants.point(x,y+.57*h,z)
  plants.tri(trunk,plants.point(x-.27,y,z+.25),plants.point(x+.27,y,z-.25),color(0x5d5038))
  plants.tri(trunk,plants.point(x+.27,y,z+.25),plants.point(x-.27,y,z-.25),color(0x5d5038))
  // Broken, overlapping crowns keep the silhouettes irregular from above.
  for(let j=0;j<4;j++){
   let t=1.98*j+i
   let X=j?x+r*.62*Math.cos(t):x,Z=j?z+r*.6*Math.sin(t):z
   let Y=y+h*(j?.68+.12*detailRand():.83),R=r*(j?.5+detailRand()*.36:.85)
   let top=plants.point(X,Y+.71*R,Z),low=plants.point(X,Y-1.11*R,Z),ring=[]
   for(let k=0;k<8;k++){
    let u=k*pi*.25+i*.12,radius=R*(.75+detailRand()*.48)
    ring.push(plants.point(X+radius*Math.cos(u),Y+R*(.47*detailRand()-.37),Z+radius*Math.sin(u)))
   }
   for(let k=0;k<8;k++){
    let bright=.98+.14*Math.cos(k*pi*.25+i*.12)-j*.075
    plants.tri(top,ring[k],ring[(k+1)%8],tint(c,bright))
    plants.tri(low,ring[k],ring[(k+1)%8],tint(c,.6*bright))
   }
  }
 }
 return {chunks,palms:palms.bake(r),street:street.bake(r,14),city:town.bake(r,4),trees:plants.bake(r,15),shadows:shade.bake(r,9)}
}
