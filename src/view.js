import {solarTime} from './lighting-cycle.js'
import {makeWeather,NX,NY,NZ,VARIANTS,paintCanopyRain} from './weather.js'
import {Q,V,vec,qrot,forward,clamp,sat,rad,pi,blend,damp,local,cloudbank,random,field,wingWake,WAKE_SAMPLES} from './sim.js'
import {pipeline} from './gpu.js'
import {Matrix4} from 'three'
import {aircraft,environment,color,rgb,Mesh} from './art.js'
const one=vec(1,1,1),zero=vec(),mat=(p,q=new Q(),s=one)=>new Matrix4().compose(p,q,s)
const frac=v=>v-Math.floor(v)
function gen(r){
 let rand=random(196),noise=new Float32Array(65536).map(()=>rand())
 function n(x,y){
 let a=Math.floor(x)&255,b=Math.floor(y)&255,u=frac(x),v=frac(y),c=(a+1)&255,d=(b+1)&255
 u=u*u*(3-2*u);v=v*v*(3-2*v)
 return blend(blend(noise[a+256*b],noise[c+256*b],u),blend(noise[a+256*d],noise[c+256*d],u),v)}
 function f(x,y){let v=0;for(let i=1;i<=64;i*=2)v+=(n(x*i,y*i)-.5)/i;return v}
 function make(idx,w,h,fn){
 let a=new Uint32Array(r.memory.buffer,r.texture(idx,w,h),w*h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*w+x]=fn(x/w,y/h,x,y)
 }
 // Tiled slopes for independently moving short and long wind waves.
 const wave=new Float32Array(512*512)
 for(let j=0;j<512;j++)for(let i=0;i<512;i++){
  const u=i/512,v=j/512
  wave[i+512*j]=n(u*256,v*256)+.82*n(v*256,u*256)+1.4*n(u*256+v*256,v*256)
 }
 make(6,512,512,(x,y,i,j)=>{
  const dx=wave[((i+1)&511)+j*512]-wave[((i+511)&511)+512*j]
  const dz=wave[i+((j+1)&511)*512]-wave[i+((j+511)&511)*512]
  return rgb(255*sat(.28+f(x*5,y*6)*sat(Math.min(x,y,1-x,1-y)*8)),128+dx*104,128+dz*104)
 })
 make(14,512,512,(x,y,i,j)=>{
 let v=202+rand()*22+f(18*x,18*y)*29+f(3*x,3*y)*21
 if(i%128===0||j%128===0)v-=36
 return rgb(v,v,v)})
 make(7,512,256,(x,y)=>{
 let a=f(x*5,y*4),b=f(100+x*10,44+y*8)
 let dx=(x-.5)*2,dy=(y-.55)*2,mask=(.73-dx*dx-dy*dy)+.4*a+.24*b-.31*Math.abs(Math.sin(x*11))*Math.abs(dy)
 let val=clamp(259-y*82+38*b+45*a+26*dx+17*mask,160,255)
 return rgb(val,val+8,Math.min(255,val+22),Math.floor(sat(mask*3.2)*sat((.94-y)*11)*sat((1-Math.abs(dx))*11)*sat(y*11)*245))})
 make(8,128,128,(x,y)=>{let l=Math.hypot(x-.5,y-.5)*2,k=sat(1-l);return rgb(255,98+157*k,16+218*k**3,Math.floor(k**2*255))})
 make(13,1024,1024,(x,y,i,j)=>{
 let a=i%128,b=(j+(Math.floor(i/128)%2)*57)%202
 let panel=183+25*n(x*7,y*9)+28*f(x*11,y*11)+rand()*13
 if((a<2||b<2))panel*=.68
 if(a===3||b===3)panel+=27
 if((a===5||a===122)&&b%8<2||b===5&&a%8<2)panel*=.56
 if(a>41&&a<85&&b>20&&b<73&&(b<23||a<44||a>81||b>70))panel*=.69
 if(a>52&&a<76&&b>32&&b<43&&b%4<2)panel*=.48
 return rgb(panel,panel,panel)})
 make(12,512,512,(x,y,i,j)=>{
 let a=i%64,b=j%80,v=28+rand()*12
 const id=(Math.floor(j/80)*7+Math.floor(i/64)*11)%8
 if(a<3||b<3)v=13
 if(a===4||b===4)v=53
 if(b>9&&b<15&&a%5>1&&a>14&&a<51)v=195
 let d=Math.hypot(a-32,b-42)
 if(d<21)v=12
 if(d<18)v=78-b*.7
 if(d<15)v=25+rand()*13
 if(d<12&&Math.abs((a-32)*Math.cos(id)+(b-42)*Math.sin(id))<1.6)v=226
 if(d>11&&d<14&&Math.sin(12*Math.atan2(b-42,a-32))>.75)v=178
 if(id===4||id===6||id===2){
  if(a>9&&a<56&&b>20&&b<58)v=17
  if(a>14&&a<53&&b>26&&b<51){
    if(id===6&&b%4<1&&a%8>1)return rgb(30,182,117)
    if(id===4&&b%9<3&&a%10<7)return rgb(208,164,92)
    if(id===2&&a%12<9)return rgb(73,83,86)
  }
 }
 if(b>68&&b<72&&a>16&&a<48&&a%3)v=155
 if(i<64&&d<14)return rgb(169,28,21)
 return rgb(v,v+4,v+8)})
 make(11,512,512,(x,y,i,j)=>{
 let v=51+(f(x*5,y*8))*28+rand()*12-23*(x%0.25<.013||y<.01)
 if(i%128===9&&j%10<6)v+=67
 if(i%4===0||j%4===0)v-=9
 return rgb(v*.84,v*.91,v*.72)})
}
export class Gaze{
 constructor(){this.yaw=this.pitch=this.zy=this.zp=0;this.zoom=1;this.desired=1;this.track=true;this.override=0;this.chase=false;this.orbitX=this.orbitY=0;this.z2=1;this.heading=new Q()}
 center(reset=false,preserveOrbit=!this.chase){this.zy=this.zp=0;if(!preserveOrbit)this.orbitX=this.orbitY=0;this.track=false;this.override=0;if(reset)this.desired=1}
 swap(){this.chase=!this.chase;let z=this.desired;this.desired=this.zoom=this.z2;this.z2=z}
 step(s,u,pref,dt){
 let lookX=u.lookX||0,lookY=u.lookY||0
 this.desired=clamp(this.desired*Math.exp((u.zoom||0)*dt*1.6),1,4)
 this.zoom=damp(this.zoom,this.desired,14,dt)
 const k=dt*2.7*pref.look/this.zoom
 let manual=Math.abs(lookX)+Math.abs(lookY)>.015
 if(manual){
 if(!this.override){this.zy=this.yaw;this.zp=this.pitch}
 this.override=.86
 this.zy+=lookX*k;this.zp=clamp(this.zp-lookY*k,-1.54,1.54)
 }else this.override=Math.max(0,this.override-dt)
 if(this.chase){
 this.orbitX+=lookX*k;this.orbitY=clamp(this.orbitY+lookY*k,-1.43,1.43)

 }
 if(!this.override&&s.a.lock&&this.track){
 if(s.a.los){
 let pt=local(s.a,s.b.p),yaw=Math.atan2(pt.x,-pt.z),pitch=Math.atan2(pt.y,Math.hypot(pt.x,pt.z))
 let w=sat((pt.angleTo(vec(0,0,-1))/rad*this.zoom-4)/12);w=w*w*(3-2*w)
 this.zy=yaw*w;this.zp=pitch*w}
 }else if(!this.override&&this.track&&!s.a.lock&&this.wasLocked){this.zy=this.zp=0}
 this.wasLocked=s.a.lock
 let delta=this.zy-this.yaw;delta=Math.atan2(Math.sin(delta),Math.cos(delta))
 let rate=manual?22:pref.follow
 this.yaw+=clamp(delta*(1-Math.exp(-dt*rate)),-dt*4.6,dt*4.6)
 this.pitch+=clamp((this.zp-this.pitch)*(1-Math.exp(-dt*rate)),-dt*4.6,dt*4.6)
 this.heading=qrot(this.pitch,-this.yaw,0)
 }
}
export async function makeView(parent){
 let {instance:{exports:r}}=await WebAssembly.instantiate(await (await fetch('render.wasm?v=4')).arrayBuffer())
 let canvas=document.createElement('canvas'),ctx,buf=r.memory.buffer
 let cpu=r,textures=[]
 r={...cpu,texture(i,w,h){let p=cpu.texture(i,w,h);textures[i]={w,h,p};return p}}
 let sources=['sky.png','cat.png','hornet.png','albedo.webp','grass.jpg','rock.jpg']
 await Promise.all(sources.map(async(name,i)=>{
 let pic=new Image();pic.src=name;await pic.decode()
 let c=document.createElement('canvas');c.width=pic.width;c.height=pic.height
 let x=c.getContext('2d');x.drawImage(pic,0,0)
 let data=x.getImageData(0,0,c.width,c.height)
 new Uint8Array(buf,r.texture(i,c.width,c.height),data.data.length).set(data.data)
 }))
 // Local licensed cliff material is decoded before any flight frame. A failed
 // optional asset never blocks the original material or software fallback.
 let cliffMaps=null
 try{
  cliffMaps=await Promise.all(['cliff.webp','cliff-normal.webp'].map(async(name)=>{
   let pic=new Image();pic.src=name;await pic.decode()
   let c=document.createElement('canvas');c.width=pic.width;c.height=pic.height
   let g=c.getContext('2d');g.drawImage(pic,0,0)
   return {w:c.width,h:c.height,pixels:g.getImageData(0,0,c.width,c.height).data}
  }))
 }catch{cliffMaps=null}
 let seaSpectrum=null
 try{
  const response=await fetch('ocean-spectral.bin')
  if(response.ok){const bytes=new Uint8Array(await response.arrayBuffer());if(bytes.length===48*48*32*3)seaSpectrum=bytes}
 }catch{}
 gen(r);r.prepare()
 let h=new Int16Array(await (await fetch('height.bin')).arrayBuffer()),ground=field(h)
 let land=environment(r,h,ground),jets=[aircraft(r,0),aircraft(r,1)]
 let cabin=new Mesh()
 cabin.grid(40,22,(u,v)=>{
 let x=(u-.5)*1.84,y=(.483-v)*1.075
 let d=.64-.24*x*x+.06*(v>.53?1:0)
 return [x*d,y*d,-d]})
 let rims=[cabin.bake(r,1),cabin.bake(r,2)]
 let tub=new Mesh(),panels=new Mesh()
 tub.box(0,-.935,0,1.3,.14,2.4,color(0x191f28))
 tub.box(0,-.86,-.76,1.3,.51,.22,color(0x171b22))
 // Back seat, glare shield, webbing and sidewalls sit below the rear sightline.
 let seat=new Mesh
 tub.box(0,-.69,.99,1.14,.91,.33,color(0x202431))
 tub.box(0,-.44,.65,.59,.62,.22,color(0x101419))
 seat.face([-.255,-.16,.52],[.255,-.16,.52],[.255,-.71,.5],[-.255,-.71,.5],-1)
 for(let a of [-1,1]){
 let x=a*.56
 tub.box(x,-.61,.39,.18,.61,1.68,color(0x252731))
 tub.box(x,-.29,.39,.13,.04,1.68,color(0x4d5053))
 tub.box(x,-.26,.39,.083,.05,1.68,color(0x13181f))
 tub.box(a*.31,-.7,.03,.24,.14,.77,color(0x424a39))
 for(let j=0;j<28;j++)tub.box(x,-.23,.055*j-.39,.013,.012,.014,color(0xbcbcc0))
 seat.face([a*.105,-.18,.49],[a*.18,-.18,.49],[a*.226,-.59,.48],[a*.151,-.59,.48],rgb(200,191,146))
 tub.box(.17*a,-.27,.477,.086,.055,.021,color(0x9ca4a7));tub.box(.17*a,-.27,.455,.06,.026,.021,color(0x252934))
 panels.face([a*.23,-.52,-.59],[a*.50,-.405,-.59],[a*.50,-.405,.34],[a*.23,-.53,.34],-1)
 panels.face([a*.52,-.411,-.739],[0,-.411,-.739],[0,-.83,-.53],[a*.51,-.83,-.53],-1)
 // Lower console bezels
 for(let j=0;j<6;j++){
  const k=a*(.046+j*.067)
  tub.box(k,-.465,-.625,.058,.021,.036,color(0x191d21))
  tub.box(k,-.467,-.601,.045,.013,.012,color(j===1?0xb42b22:0x303743))
  tub.box(k,-.466,-.593,.028,.0025,.005,color(j===1?0xffbe53:0xaeb6ad))
  tub.box(k+.021,-.469,-.596,.003,.003,.004,color(0x888d91))
 }
 }
 tub.box(0,-.65,-.25,.04,.45,.04,color(0x4f5659));tub.box(0,-.41,-.25,.082,.14,.083,color(0x11151c));tub.box(.018,-.34,-.21,.032,.03,.03,color(0xfb2721))
 let shell=tub.bake(r,10),side=panels.bake(r,12),harness=seat.bake(r,11)
  let glow=[],cloud=[]
 for(let k=0;k<8;k++){let m=new Mesh().grid(1,1,(u,v)=>[u-.5,.5-v,0],(k+1)*31);cloud.push(m.bake(r,7));glow.push(m.bake(r,8))}
 let worldMatrix=new Float32Array(buf,r.matrix(),16),identity=new Matrix4()
 let W,H,F,pix,cam,inverse,rot,front,gpu=false,softwareClouds
 function prepareFallback(){
  if(softwareClouds)return
  // Flatten the same lit volumes into profile and overhead views only for
  // software rendering. Keep the smaller puff texture for missiles and smoke.
  const {pixels,shade,size}=makeWeather(),layers=[]
  const noise=new Uint8Array(buf,textures[6].p,512*512*4)
  for(let z=0;z<512;z++)for(let x=0;x<512;x++)
   noise[4*(x+z*512)]=shade[Math.round(x*1.5)+size*Math.round(z*1.5)]
  const atlas=new Uint32Array(buf,cpu.texture(7,512,512),512*512)
  const puffs=new Uint32Array(buf,textures[7].p,512*256)
  for(let j=0;j<128;j++)for(let i=0;i<256;i++)atlas[j*512+i]=puffs[j*1024+i*2]
  for(let index=0;index<=VARIANTS*2;index++){
   let x0=(index%2)*256,y0=(index>>1)*128
   const frames=[]
   for(let k=0;k<8;k++){
    const m=new Mesh().grid(1,1,(u,v)=>[u-.5,.5-v,0,(x0+1+u*253)/511,(y0+1+v*125)/511],(k+1)*31)
    frames.push(m.bake(cpu,7))
   }
   if(index===0){cloud=frames;continue}
   layers.push(frames)
   let overhead=index>VARIANTS,base=((index-1)%VARIANTS)*NX*NY*NZ
   for(let j=0;j<128;j++)for(let i=0;i<256;i++){
    let alpha=0,light=0,ambient=0
    const xf=i*(NX-1)/255,xx=Math.floor(xf),u=xf-xx,xx1=Math.min(xx+1,NX-1)
    const yf=j*((overhead?NZ:NY)-1)/127,jj=Math.floor(yf),v=yf-jj,jj1=Math.min(jj+1,(overhead?NZ:NY)-1)
    for(let k=0;k<(overhead?NY:NZ);k++){
     const z=overhead?jj:NZ-1-k,y=overhead?NY-1-k:NY-1-jj;
     const z1=overhead?jj1:z,y1=overhead?y:NY-1-jj1;
     const idx=2*(base+xx+NX*(y+NY*z)),idx1=2*(base+xx+NX*(y1+NY*z1));
     const dx=(xx1-xx)*2;
     const density=(pixels[idx]*(1-u)+pixels[idx+dx]*u)*(1-v)+(pixels[idx1]*(1-u)+pixels[idx1+dx]*u)*v;
     const sunlight=(pixels[idx+1]*(1-u)+pixels[idx+dx+1]*u)*(1-v)+(pixels[idx1+1]*(1-u)+pixels[idx1+dx+1]*u)*v;
     const weight=(1-alpha)*density*.00058;
     alpha+=weight;light+=weight*sunlight;ambient+=weight*y/NY
    }
    const den=Math.max(.001,alpha),up=ambient/den,lit=light/(255*den)
    const r=255*(.36+.34*up+.49*lit),g=255*(.45+.30*up+.45*lit),b=255*(.57+.24*up+.37*lit)
    const roll=v=>Math.min(255,v/(1+Math.max(0,v/255-.88)*.55))
    atlas[x0+i+512*(y0+j)]=rgb(roll(r),roll(g),roll(b),Math.round(alpha*252))
   }
   // Filter the projected cells in texture space once to keep their edges soft.
   const layer=new Uint8Array(atlas.buffer,atlas.byteOffset+4*(x0+512*y0),4*(127*512+256))
   const temp=layer.slice()
   for(let j=2;j<126;j++)for(let i=8;i<1016;i++){
    let k=j*2048+i
    temp[k]=(layer[k-8]+4*layer[k-4]+6*layer[k]+4*layer[k+4]+layer[k+8])/16
   }
   for(let j=2;j<126;j++)for(let i=8;i<1016;i++){
    let k=j*2048+i
    layer[k]=(temp[k-4096]+4*temp[k-2048]+6*temp[k]+4*temp[k+2048]+temp[k+4096])/16
   }
  }
  softwareClouds=layers
 }

 try{
  let gl=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:false,powerPreference:'high-performance'})
  if(gl?.createShader){
   let backend=pipeline(gl,buf,textures,worldMatrix,land,cliffMaps,seaSpectrum)
   gpu=true;r={...r,...backend}
   // Context loss can otherwise leave a frozen canvas while the jet keeps flying.
   // Keep the loaded scene and run the same pass on the software renderer.
   canvas.addEventListener?.('webglcontextlost',()=>{
    if(!gpu)return
    let fallback=document.createElement('canvas')
    ctx=fallback.getContext('2d',{alpha:false,desynchronized:true})
    canvas.replaceWith(fallback);canvas=fallback
    gpu=false;r=cpu;W=H=0;reflected=-10;prepareFallback()
   },{once:true})
  }
 }catch(err){console.warn('Graphics fallback',err);canvas=document.createElement('canvas')}
 if(!gpu){prepareFallback();ctx=canvas.getContext('2d',{alpha:false,desynchronized:true})}
 parent.append(canvas)
 function draw(m,model=identity,light=1,highlight=0){
 worldMatrix.set((model===identity?inverse:new Matrix4().multiplyMatrices(inverse,model)).elements)
 r.draw(m.a,m.count,m.b,m.n,m.mode,light,highlight)
 }
 function project(pos){
 let p=pos.clone().applyMatrix4(inverse),d=-p.z||.00001
 return {x:.5+F*p.x/d/W,y:.5-F*p.y/d/H,d,f:F/W}}
 function billboard(m,p,w,h=w){draw(m,mat(p,rot,vec(w,h,1)))}
 let daylight=solarTime(0)
 function renderJet(a,g,inside){
 let j=jets[a.type],p=a.p,b=mat(p,a.q),sweep=a.type?0:a.sweep*.69
 let sun=vec(...daylight.direction).applyQuaternion(a.q.clone().invert())
 let lighting=.52+.43*sat(sun.y)+.08*Math.abs(sun.x),spec=13*sat(sun.y*2-.5)
 draw(inside?j.back:j.body,b,lighting,spec)
 for(let k=0;k<2;k++){
 let side=k?1:-1
 draw(j.w[k],b.clone().multiply(mat(vec(side*2.1,0,0),qrot(0,-side*sweep,0))),lighting,spec)
 if(!a.tail||k)draw(j.tail[k],b,.63+.43*sat(side*sun.x),1)
 if(a.msl>k)draw(j.missiles[k],b.clone().multiply(mat(vec(side*3,-.13,1.47))))
 if(!inside&&a.rpm>.62&&a.engine!==side){
 draw(j.engines[k],b);let glowP=vec(side*j.d,-.09,8.47).applyMatrix4(b)
 let l=a.rpm>.99?3.5:1.85+.24*a.rpm
 billboard(glow[a.rpm>.99?7:4],glowP,l)
 if(a.rpm>1)for(let i=1;i<=9;i++){
  let length=(a.rpm-1)*3.2+.22
  billboard(glow[Math.max(0,7-i)],vec(side*j.d,-.09,8.36+i*length).applyMatrix4(b),1.82-.057*i)
 }
 }
 if(Math.abs(a.g)>4){
 for(let i=0;i<5;i++){
 let pos=vec(side*(2.5+i*.61),.65,.85+i*.64).applyMatrix4(b)
 billboard(cloud[0],pos,3.9,1.1)}
 }
 }}
 // Two tapered ribbons per aircraft. Each point is a previous wingtip
 // in world space, so vortices unwind behind a rolling or banking jet.
 let wakeMesh=new Mesh()
 for(let i=0;i<2*WAKE_SAMPLES;i++)wakeMesh.face([0,0,0],[0,0,0],[0,0,0],[0,0,0],0)
 const wake=wakeMesh.bake(r,9)
 const wakeV=new Float32Array(buf,wake.a,wake.count*5),wakeT=new Uint32Array(buf,wake.b,wake.n*4)
 function vapor(p,t){
  if(!p.wake||p.dead||p.p.distanceTo(cam)>2300)return
  const path=[wingWake(p,t),...p.wake]
  let k=0
  for(const key of ['left','right']){
   let prev=null
   for(let i=0;i<path.length;i++){
    const pt=path[i][key],age=sat((t-path[i].t)*1.5)
    let tangent=i?pt.clone().sub(path[i-1][key]):p.v.clone().negate()
    if(tangent.lengthSq()<.001)tangent=p.v.clone().negate()
    let width=tangent.cross(cam.clone().sub(pt)).normalize().multiplyScalar(.074+age*.54)
    const pair=[pt.clone().add(width),pt.clone().sub(width)]
    if(prev){
     let alpha=path[i].strength*(1-age)**1.39
     let tint=rgb(237,249,255,Math.round((gpu?76:31)*alpha))
     wakeT[k*8+3]=wakeT[k*8+7]=tint
     let j=20*k
     for(const v of [prev[0],prev[1],pair[1],pair[0]]){
       wakeV[j]=v.x;wakeV[j+1]=v.y;wakeV[j+2]=v.z;j+=5
     }
     k++
    }
    prev=pair
   }
  }
  worldMatrix.set(inverse.elements)
  r.draw(wake.a,wake.count,wake.b,k*2,9,1,-1,true)
 }
 let reflected=-10
 function render(s,g,pr,width,height,res){
 let a=s.a,b=s.b,ar=width/height
 daylight=solarTime(s.time)
 if(!gpu)canvas.style.filter='brightness('+(.30+.70*daylight.day)+')'
 let w=Math.max(32,Math.round(width*res)),h=Math.max(32,Math.round(height*res))
 if(w*h>2500000){w=Math.floor(Math.sqrt(2470000*ar));h=Math.floor(w/ar)}
 if(W!==w||H!==h){W=canvas.width=w;H=canvas.height=h;if(!gpu)pix=new ImageData(new Uint8ClampedArray(buf,r.pixels(),w*h*4),w,h)}
 let external=g.chase||a.dead,off=vec(pr.x*.01,pr.y*.01,pr.z*.01)
 let magnif=g.zoom
 // The pilot leans around the canopy post during off-axis tracking.
 let lean=sat((Math.abs(Math.sin(g.yaw))-.052)*5.8)
 off.x+=.104*lean*Math.sign(Math.sin(g.yaw))
 off.y+=.038*lean+.032*sat(-g.pitch*2)
 let jolt=pr.motion*(Math.max(0,Math.abs(a.g)-4)*.00057+(a.flash>0?.002:0))
 if(!external){
 rot=a.q.clone().multiply(g.heading).multiply(qrot((pr.pitch||0)*rad+Math.sin(s.time*43)*jolt,-pr.yaw*rad,pr.tilt*rad))
 cam=vec(0,1.37,-5.84).add(off).applyQuaternion(a.q).add(a.p)
 F=Math.max(H*1.02,Math.min(W,H*2.25))*.5/Math.tan(pr.fov*rad*.5)*magnif
 }else{
 let q=a.q.clone(),bank=vec(1,0,0).applyQuaternion(q).y,up=vec(0,1,0).applyQuaternion(q).y
 q.multiply(qrot(0,0,-Math.atan2(bank,up)*(1-pr.roll)))
 let dist=pr.distance*Math.max(1,.82/ar)
 rot=q.multiply(qrot(-Math.atan2(pr.height,dist)-g.orbitY,-g.orbitX,0))
 cam=vec(pr.offset,0,dist).applyQuaternion(rot).add(a.p)
 cam.y=Math.max(cam.y,ground(cam.x,cam.z)+2)
 rot=rot.clone().multiply(qrot(.135/magnif,0,0))
 F=Math.max(H*1.05,Math.min(W,H*2.2))*.5/Math.tan(pr.lens*rad*.5)*magnif
 }
 if(gpu){
  const light=vec(...daylight.direction).normalize()
  const transform=new Matrix4().lookAt(light,zero,vec(0,1,0)).setPosition(a.p).invert()
  const projection=new Matrix4().makeScale(1/12,1/12,-1/12).multiply(transform)
  const model=mat(a.p,a.q),j=jets[a.type],parts=[[j.body,model]]
  for(let k=0;k<2;k++){
   let side=k?1:-1
   const wing=model.clone().multiply(mat(vec(side*2.1,0,0),qrot(0,a.type?0:-side*a.sweep*.69,0)))
   parts.push([j.w[k],wing])
   if(!a.tail||k)parts.push([j.tail[k],model])
  }
  r.jetShadow(projection,parts)
 }
 if(!external&&a.type===0&&(Math.abs(s.time-reflected)>.14||s.time===0)){
 reflected=s.time
 let rear=mat(cam,a.q.clone().multiply(qrot(.018,pi,0)))
 worldMatrix.set(rear.elements)
 r.start(192,64,100,s.time,cam.y,true)
 inverse=rear.clone().invert()
 for(let ch of land.chunks)if(ch.p.clone().applyMatrix4(inverse).z<1600)draw(ch.lod)
 draw(jets[b.type].body,mat(b.p,b.q));r.capture()
 }
 let camera=mat(cam,rot);inverse=camera.clone().invert();front=forward(rot)
 worldMatrix.set(camera.elements)
 r.start(W,H,F,s.time,cam.y)
 let vis=(p,radius)=>{let v=p.clone().applyMatrix4(inverse)
 return v.z<radius&&Math.abs(v.x)<-v.z*W/(2*F)+radius*1.7&&Math.abs(v.y)<-v.z*H/(2*F)+radius*1.7}
 for(let ch of land.chunks)if(vis(ch.p,ch.radius))draw(ch.p.distanceToSquared(cam)>41000000?ch.lod:ch.m)
 if(cam.length()<13000&&vis(vec(-250,0,1000),1800)){
  draw(land.street);draw(land.city)
  if(cam.length()<5900){draw(land.trees);draw(land.palms);if(!gpu)draw(land.shadows)}
 }
 for(const bogey of s.bogeys||[b])if(!pr.originalAirframes?.has(bogey.modelId))renderJet(bogey,g,false)
 if(s.escort&&!pr.originalAirframes?.has(s.escort.modelId))renderJet(s.escort,g,false)
 if(external){if(!pr.originalAirframes?.has(a.modelId))renderJet(a,g,false)}
 else if(!pr.originalCockpit)renderJet(a,g,true)
 if(external)vapor(a,s.time)
 for(const bogey of s.bogeys||[b])if(bogey.los)vapor(bogey,s.time)
 let haze=0
 if(gpu)r.clouds(camera,2*F/W,2*F/H,pr.quality===1?.59:res<.81?.78:1)
 else{
  const up=vec(0,1,0),q=new Q().setFromRotationMatrix(new Matrix4().lookAt(cam,cam.clone().add(front),up))
  for(let i=0;i<cloudbank.length;i++){
   let c=cloudbank[i],d=c.pos.distanceTo(cam)
   if(d<c.w*.37)haze=Math.max(haze,sat((.37-d/c.w)*3.1))
   if(d>17900||!vis(c.pos,c.w*.69)||d<c.w*.10)continue
   let angle=Math.abs(c.pos.y-cam.y)/d
   let weight=sat((18000-d)/5000)*sat((d/c.w-.1)*3)
   const top=sat((angle-.37)*3.9)
   for(let j=0;j<2;j++){
    const alpha=weight*(j?top:1-top)
    if(alpha<.06)continue
    let m=softwareClouds[i%VARIANTS+j*VARIANTS][clamp(Math.round(alpha*8)-1,0,7)]
    draw(m,mat(c.pos,q,vec(c.w,c.w*(.5+.47*angle),1)))
   }
  }
 }
 for(let e of s.effects){
 let age=1-e.life/e.max
 if(e.kind==='smoke'||e.kind==='trail')billboard(cloud[Math.floor((1-age)*4)],e.p,(3+e.size*age)*2)
 else billboard(glow[Math.floor(7*(1-age))],e.p,e.size*(e.kind==='boom'?age*4+.6:5))
 }
 for(let m of s.shots)if(m.rocket&&!pr.originalStores?.has(m.storeId))billboard(glow[7],m.p,7)
 let body=mat(a.p,a.q),eye=body.clone().multiply(mat(vec(0,1.37,-5.84)))
 if(!external){
 // Optional visual rain is behind all solid cockpit panels, keeping controls crisp.
 if(pr.canopyRain){
  if(gpu)r.canopyRain(s.time,W,H,a.speed,.95);
  else paintCanopyRain(pix.data,W,H,s.time,a.speed,.95);
 }
 if(!pr.originalCockpit){
  draw(shell,eye);draw(side,eye);draw(harness,eye)
  let sun=vec(...daylight.direction).applyQuaternion(a.q.clone().invert())
  draw(rims[a.type],eye,.91+.2*sun.y,.42*sun.x)
 }
 }
 r.finish?.(pr.quality!==1)
 if(!gpu)ctx.putImageData(pix,0,0)
 const cockpit=(u,v)=>{let x=(u-.5)*1.84,y=(.483-v)*1.075,d=.64-.24*x*x+(v>.53?.06:0)
 return project(vec(x*d,y*d,-d).applyMatrix4(eye))}
 return {project,cam,rot,external,cockpit,usesPanelAtlas:!external&&!pr.originalCockpit,haze,front,ground,renderer:gpu?"WebGL":"Software"}
 }
 function panelTexture(type){
  const {p,w,h}=textures[1+type]
  return {data:new Uint8Array(buf,p,w*h*4).slice(),w,h}
 }
 return {render,ground,panelTexture,get canvas(){return canvas},get gpu(){return gpu}}
}
