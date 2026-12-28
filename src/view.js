import {Q,V,vec,qrot,forward,clamp,sat,rad,pi,blend,damp,local,cloudbank,random,field} from './sim.js'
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
 make(6,512,512,(x,y)=>rgb(255*sat(.28+f(x*5,y*6)*sat(Math.min(x,y,1-x,1-y)*8)),0,0))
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
 if((a<2||b<2))panel*=.45
 if(a===3||b===3)panel+=27
 if((a===5||a===122)&&b%8<2||b===5&&a%8<2)panel*=.44
 if(a>41&&a<85&&b>20&&b<73&&(b<23||a<44||a>81||b>70))panel*=.48
 if(a>52&&a<76&&b>32&&b<43&&b%4<2)panel*=.27
 return rgb(panel,panel,panel)})
 make(12,512,512,(x,y,i,j)=>{
 let a=i%64,b=j%80,v=28+rand()*12
 if(a<3||b<3)v=13
 if(a===4||b===4)v=53
 if(b>9&&b<15&&a%5>1&&a>14&&a<51)v=195
 let d=Math.hypot(a-32,b-42)
 if(d<21)v=12
 if(d<18)v=78-b*.7
 if(d<15)v=25+rand()*13
 if(d<10&&Math.abs(a-32+(b-42)*.43)<2)v=226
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
 center(reset=false){this.zy=this.zp=this.orbitX=this.orbitY=0;this.track=false;this.override=0;if(reset)this.desired=1}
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
 if(!this.override&&pref.returnOrbit){this.orbitX=damp(this.orbitX,0,3.8,dt);this.orbitY=damp(this.orbitY,0,3.8,dt)}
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
 let {instance:{exports:r}}=await WebAssembly.instantiate(await (await fetch('render.wasm')).arrayBuffer())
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
 gen(r);r.prepare()
 let h=new Int16Array(await (await fetch('height.bin')).arrayBuffer()),ground=field(h)
 let land=environment(r,h,ground),jets=[aircraft(r,0),aircraft(r,1)]
 let cabin=new Mesh()
 cabin.grid(40,22,(u,v)=>{
 let x=(u-.5)*2.12,y=(.443-v)*1.193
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
 for(let j=0;j<6;j++)tub.box(a*(.046+j*.067),-.465,-.625,.058,.021,.036,color(j===1?0x9c2021:0x303743))
 }
 tub.box(0,-.65,-.25,.04,.45,.04,color(0x4f5659));tub.box(0,-.41,-.25,.082,.14,.083,color(0x11151c));tub.box(.018,-.34,-.21,.032,.03,.03,color(0xfb2721))
 let shell=tub.bake(r,10),side=panels.bake(r,12),harness=seat.bake(r,11)
  let glow=[],cloud=[]
 for(let k=0;k<8;k++){let m=new Mesh().grid(1,1,(u,v)=>[u-.5,.5-v,0],(k+1)*31);cloud.push(m.bake(r,7));glow.push(m.bake(r,8))}
 let worldMatrix=new Float32Array(buf,r.matrix(),16),identity=new Matrix4()
 let W,H,F,pix,cam,inverse,rot,front,gpu=false
 try{
  let gl=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:false,powerPreference:'high-performance'})
  if(gl?.createShader){
   let backend=pipeline(gl,buf,textures,worldMatrix)
   gpu=true;r={...r,...backend}
   // Context loss can otherwise leave a frozen canvas while the jet keeps flying.
   // Keep the loaded scene and run the same pass on the software renderer.
   canvas.addEventListener?.('webglcontextlost',()=>{
    if(!gpu)return
    let fallback=document.createElement('canvas')
    ctx=fallback.getContext('2d',{alpha:false,desynchronized:true})
    canvas.replaceWith(fallback);canvas=fallback
    gpu=false;r=cpu;W=H=0;reflected=-10
   },{once:true})
  }
 }catch(err){console.warn('Graphics fallback',err);canvas=document.createElement('canvas')}
 if(!gpu)ctx=canvas.getContext('2d',{alpha:false,desynchronized:true})
 parent.append(canvas)
 function draw(m,model=identity,light=1,highlight=0){
 worldMatrix.set((model===identity?inverse:new Matrix4().multiplyMatrices(inverse,model)).elements)
 r.draw(m.a,m.count,m.b,m.n,m.mode,light,highlight)
 }
 function project(pos){
 let p=pos.clone().applyMatrix4(inverse),d=-p.z||.00001
 return {x:.5+F*p.x/d/W,y:.5-F*p.y/d/H,d,f:F/W}}
 function billboard(m,p,w,h=w){draw(m,mat(p,rot,vec(w,h,1)))}
 function renderJet(a,g,inside){
 let j=jets[a.type],p=a.p,b=mat(p,a.q),sweep=a.type?0:a.sweep*.69
 let sun=vec(.754,.592,-.283).applyQuaternion(a.q.clone().invert())
 let lighting=.52+.43*sat(sun.y)+.08*Math.abs(sun.x),spec=13*sat(sun.y*2-.5)
 draw(inside?j.back:j.body,b,lighting,spec)
 for(let k=0;k<2;k++){
 let side=k?1:-1
 draw(j.w[k],b.clone().multiply(mat(vec(side*2.1,0,0),qrot(0,-side*sweep,0))),lighting,spec)
 if(!a.tail||k)draw(j.tail[k],b,.63+.43*sat(side*sun.x),1)
 if(a.msl>k)draw(j.missiles[k],b.clone().multiply(mat(vec(side*3,-.13,1.47))))
 if(!inside&&a.rpm>.62&&a.engine!==side){
 draw(j.engines[k],b);let glowP=vec(side*j.d,-.09,8.47).applyMatrix4(b)
 let l=a.rpm>.99?4.5:2.8
 billboard(glow[a.rpm>.99?7:5],glowP,l)
 if(a.rpm>1)for(let i=1;i<=5;i++)billboard(glow[6-i],vec(side*j.d,-.09,8.4+i*.52).applyMatrix4(b),2-i*.1)
 }
 if(Math.abs(a.g)>4){
 for(let i=0;i<5;i++){
 let pos=vec(side*(2.5+i*.74),.68,1+i*.7).applyMatrix4(b)
 billboard(cloud[0],pos,3.9,1.1)}
 }
 }}
 let reflected=-10
 function render(s,g,pr,width,height,res){
 let a=s.a,b=s.b,ar=width/height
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
  if(cam.length()<5900){draw(land.trees);draw(land.palms);draw(land.shadows)}
 }
 renderJet(b,g,false);renderJet(a,g,!external)
 let haze=0
 for(let c of cloudbank){
 let d=c.pos.distanceTo(cam)
 if(d<c.w*.43)haze=Math.max(haze,sat((.43-d/c.w)*3))
 if(d>17000||!vis(c.pos,c.w*.57)||d<c.w*.12)continue
 let t=clamp(Math.round(5*sat((18000-d)/5400)*sat((d/c.w-.12)*3)),0,7)
 billboard(cloud[t],c.pos,c.w,c.w*.53)
 if(d<12000){
 let seed=c.pos.z*.031
 for(let k=0;k<4;k++){
 let w=c.w*(.29+.16*Math.sin(seed+k))
 let p=vec(.36*Math.sin(5.47*k+seed),.087*Math.sin(seed+k*2.7),.38*Math.cos(seed+k*3.11)).multiplyScalar(c.w).add(c.pos)
 billboard(cloud[t],p,w,w*.69)
 }}
 }
 for(let e of s.effects){
 let age=1-e.life/e.max
 if(e.kind==='smoke'||e.kind==='trail')billboard(cloud[Math.floor((1-age)*4)],e.p,(3+e.size*age)*2)
 else billboard(glow[Math.floor(7*(1-age))],e.p,e.size*(e.kind==='boom'?age*4+.6:5))
 }
 for(let m of s.shots)if(m.rocket)billboard(glow[7],m.p,7)
 let body=mat(a.p,a.q),eye=body.clone().multiply(mat(vec(0,1.37,-5.84)))
 if(!external){
 draw(shell,eye);draw(side,eye);draw(harness,eye)
 let sun=vec(.754,.592,-.283).applyQuaternion(a.q.clone().invert())
 draw(rims[a.type],eye,.91+.2*sun.y,.42*sun.x)
 }
 if(!gpu)ctx.putImageData(pix,0,0)
 const cockpit=(u,v)=>{let x=(u-.5)*2.12,y=(.443-v)*1.193,d=.64-.24*x*x+(v>.53?.06:0)
 return project(vec(x*d,y*d,-d).applyMatrix4(eye))}
 return {project,cam,rot,external,cockpit,haze,front}
 }
 return {render,ground,get canvas(){return canvas},get gpu(){return gpu}}
}
