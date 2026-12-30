import {solarClock,solarTime} from './lighting-cycle.js'
import {makeFlightReadout} from './flight-readout.js'
import {swissAltitude} from './switzerland.js'
import {FREE,CONTINUOUS,SWISS_FREE,V,Q,vec,pi,clamp,sat,rad,forward,local} from './sim.js'
const green='#85ffbe',gold='#ffc365',cyan='#98efff',warn='#ff4b3b'
export function instruments(canvas){
 const c=canvas.getContext('2d'),display=makeFlightReadout(canvas.ownerDocument)
 const ledger=canvas.ownerDocument.getElementById('flightLedger')
 function line(x,y,u,v,col,width=1.5){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 function dot(x,y,r,col,w=1.5){c.beginPath();c.arc(x,y,r,0,2*pi);if(!w){c.fillStyle=col;c.fill()}else{c.lineWidth=w;c.strokeStyle=col;c.stroke()}}
 function label(text,x,y,col='#fff',size=16,align='center',face='Fly'){c.font=size+'px '+face;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y)}
 function slab(x,y,w,h){c.fillStyle='#06131fcd';c.beginPath();c.roundRect(x,y,w,h,1);c.fill()}
 function fireGlow(x,y,size){let g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,'#ffffe9');g.addColorStop(.24,'#ffb32ead');g.addColorStop(1,'#ff520000');c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)}
 return (s,g,pr,view,fps,replay,touch)=>{
 let w=innerWidth,h=innerHeight,D=Math.min(1.7,devicePixelRatio||1)
 if(canvas.width!==Math.round(w*D)||canvas.height!==Math.round(h*D)){canvas.width=Math.round(w*D);canvas.height=Math.round(h*D)}
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,w,h)
 let a=s.a,b=s.b,sm=w<650,mid=w/2,sz=sm?14:16
 let {project,cockpit,external,haze,cam,rot}=view
 function px(p){return {x:p.x*w,y:p.y*h,d:p.d}}
 let pt=v=>px(project(v)),panel=(u,v)=>px(cockpit(u,v)),target=pt(b.p)
 let sight=pt(a.p.clone().addScaledVector(forward(a.q),Math.max(300,s.dist)))
 let Y=sight.y,X=sight.x,lim=(v)=>v.d>0&&v.x>=0&&v.x<w&&v.y>=0&&v.y<h
 let speed=Math.round(a.speed*1.944),alt=Math.round((s.cfg.switzerland?swissAltitude(a.p):a.p.y)*3.28084),head=forward(a.q),heading=(Math.atan2(head.x,-head.z)/rad+(s.cfg.switzerland?540:360))%360,bank=Math.atan2(vec(1,0,0).applyQuaternion(a.q).y,vec(0,1,0).applyQuaternion(a.q).y)
 if(haze>.01){c.fillStyle='rgba(232,244,249,'+haze*.91+')';c.fillRect(0,0,w,h)}
 const sunlight=solarTime(s.time)
 let sun=pt(cam.clone().addScaledVector(vec(...sunlight.direction),1e4))
 if(sun.d>0&&Math.abs(sun.x-mid)<w){
 c.save();c.globalAlpha=.22*sunlight.direct;fireGlow(sun.x,sun.y,w*.45);c.restore()}
 for(let m of s.shots)if(m.rocket||m.tracer){
 let p=pt(m.p),v=pt(m.p.clone().addScaledVector(m.v,m.rocket?-.028:-.012))
 if(lim(p)&&v.d>0){
 if(!external&&m.a===a&&p.d<28)continue
 // Preserve the existing visual event path, but avoid thick constant-width
 // HUD beams. These are small, softly tapered arcade screen effects only.
 const dx=v.x-p.x,dy=v.y-p.y,len=Math.hypot(dx,dy),cap=Math.min(w,h)*.018
 if(len>.35){const k=Math.min(1,cap/len),ex=p.x+dx*k,ey=p.y+dy*k
  const paint=c.createLinearGradient(p.x,p.y,ex,ey)
  paint.addColorStop(0,m.rocket?'#fff0c7bb':'#fff3b7bc');paint.addColorStop(1,'#ed9b4900')
  line(p.x,p.y,ex,ey,paint,clamp(1300/p.d,.5,1.65))}
 if(m.rocket)fireGlow(p.x,p.y,clamp(2300/p.d,1,3))
 }}
 for(let e of s.effects)if(e.kind==='flare'){
 let p=pt(e.p);if(lim(p))fireGlow(p.x,p.y,clamp(3800/p.d,2,14)*sat(e.life*1.7))}
 if(view.usesPanelAtlas&&!external&&!cockpit?.customDisplays){
 if(!a.type){
 let o=panel(.5,.419),left=panel(.428,.419),top=panel(.5,.282),az=panel(.5,.574)
 if(lim(o)&&left.d>0&&top.d>0&&az.d>0){
 c.save();c.transform(o.x-left.x,o.y-left.y,(az.x-top.x)*.5,(az.y-top.y)*.5,o.x,o.y)
 let tint=c.createLinearGradient(0,-1,0,1)
 tint.addColorStop(0,'#1cd68e0b');tint.addColorStop(.9,'#16e75a37')
 c.fillStyle=tint;c.beginPath();c.ellipse(0,0,.98,1.01,0,0,2*pi);c.fill();c.restore()}}
 function screen(u,v,size,fn){
 let o=panel(u,v),j=panel(u+size,v),k=panel(u,v+size*1.777)
 if(!lim(o)||j.d<=0||k.d<=0)return
 c.save();c.transform((j.x-o.x)/100,(j.y-o.y)/100,(k.x-o.x)/100,(k.y-o.y)/100,o.x,o.y)
 c.beginPath();c.rect(-48,-48,96,96);c.clip();c.shadowColor='#69ff93';c.shadowBlur=2;fn();c.restore()
 }
 function radar(){dot(0,0,41,green,1);dot(0,0,21,green,.6)
 for(let i=0;i<8;i++){c.rotate(pi/4);line(0,37,0,42,green,1)}
 let k=38/Math.max(1500,s.dist)
 for(const bogey of s.bogeys||[b])if(!bogey.dead){let v=local(a,bogey.p),q=38/Math.max(1500,a.p.distanceTo(bogey.p));if(bogey===b)dot(v.x*q,v.z*q,3,green,0);else dot(v.x*q,v.z*q,2,'#ffd45c',0)}
 c.rotate(s.time*1.8);line(0,0,0,40,green,1)}
 screen(a.type?.328:.499,a.type?.81:.846,a.type?.099:.09,()=>{
 c.save();c.rotate(-bank)
 for(let i=-5;i<=5;i++){let y=i*13+head.y*65;line(-29,y,29,y,green,i===0?2:.65)}c.restore()
 line(-16,0,-4,0,green);line(4,0,16,0,green);dot(0,0,2,green)
 label(speed,-27,-34,green,12);label(alt,24,-34,green,12);label(Math.round(heading)+'°',0,36,green,12)})
 screen(a.type?.669:.681,a.type?.81:.881,a.type?.098:.048,radar)
 if(!a.type){
 for(let [u,v,val] of [[.301,.884,speed*.012],[.368,.878,alt*.00048],[.371,.765,a.g*.51],[.617,.878,a.rpm*4.8]]){
 screen(u,v,.049,()=>{let an=val-2.2;line(0,0,Math.sin(an)*31,-Math.cos(an)*31,'#f3ebc8',2)})}}
 }
 if(pr.clean)return
 c.save();c.shadowColor='#00151eee';c.shadowBlur=3
 let behind=target.d<0,dist=s.dist>999?(s.dist/1000).toFixed(1)+' KM':Math.round(s.dist)+' M'
 if(!b.dead&&a.los&&pr.mark&&!replay){
 let col=a.lock?(a.ready>=1?green:gold):(s.cfg.mode===SWISS_FREE||s.cfg.mode===FREE)?cyan:'#fff'
 if(lim(target)&&target.y>26&&target.y<h-24&&target.x>17&&target.x<w-17){
 let x=target.x,y=target.y,d=clamp(8.5*w/s.dist,sm?9:10,43)
 if(a.lock){c.save();c.translate(x,y);c.rotate(pi/4);c.lineWidth=1.5;c.strokeStyle=col;c.strokeRect(-d*.74,-d*.74,1.48*d,1.48*d);c.restore()
 if(a.ready){c.strokeStyle=green;c.lineWidth=2;c.beginPath();c.arc(x,y,d+4,-pi/2,-pi/2+a.ready*pi*2);c.stroke()}}
 else for(let j of [-1,1]){line(x+j*d,y-5,x+j*d,y+5,col);line(x+j*d,y-5,x+j*(d-4),y-5,col);line(x+j*d,y+5,x+j*(d-4),y+5,col)}
 label(dist,x,y-d-13,col,13)
 }else{
 let k=behind?-1:1,angle=Math.atan2((target.y-h/2)*k,(target.x-mid)*k)
 let t=Math.min((h*.4-18)/Math.abs(Math.sin(angle)),(w*.46-18)/Math.abs(Math.cos(angle)))
 let x=mid+Math.cos(angle)*t,y=h*.5+Math.sin(angle)*t
 c.save();c.translate(x,y);c.rotate(angle);line(-8,-7,4,0,col,3);line(4,0,-8,7,col,3);c.restore()
 label(dist,clamp(x,35,w-35),y+16,col,14)
 }}
 if(lim(sight)&&!a.dead){
 c.save();c.translate(X,Y)
 let radius=clamp(Math.min(w,h)*.019,8,21)
 c.shadowColor='#03151d';c.shadowBlur=3
 dot(0,0,radius,green,1.3);dot(0,0,1.6,green,0)
 for(let i=0;i<4;i++){c.rotate(pi*.5);line(radius-2,0,radius+6,0,green,1)}
 if(!external&&Math.abs(g.yaw)<.6){
 let span=Math.max(52,Math.min(h*.098,w*.061)*g.zoom)
 c.globalAlpha=.97;label(speed,-span,0,green,14);label(alt,span,0,green,14)
 c.rotate(-bank)
 for(let d of [-1,1])line(16*d,0,span*.7*d,0,green,.9)}
 c.restore()
 if(a.lock&&a.los&&s.dist<1200&&pr.lead&&target.d>0){
 let pred=b.p.clone().addScaledVector(b.v.clone().sub(a.v),s.dist/990);pred.y+=4.905*(s.dist/990)**2
 let pp=pt(pred);if(lim(pp)){line(target.x,target.y,pp.x,pp.y,'#92ffcf69',1);dot(pp.x,pp.y,5,green,1.4)}
 }}
 if(s.cfg.missionId&&s.objective){
  const missionPoint=s.phase==='recovery'?s.recovery:s.objective.p,mark=pt(missionPoint),inside=lim(mark)
  c.save();c.strokeStyle=s.phase==='recovery'?'#70eaff':'#ffb84b';c.fillStyle=c.strokeStyle;c.lineWidth=2
  if(inside){c.beginPath();c.moveTo(mark.x,mark.y-9);c.lineTo(mark.x+8,mark.y);c.lineTo(mark.x,mark.y+9);c.lineTo(mark.x-8,mark.y);c.closePath();c.stroke();line(mark.x-13,mark.y,mark.x-7,mark.y,c.strokeStyle,2);line(mark.x+7,mark.y,mark.x+13,mark.y,c.strokeStyle,2);label(s.phase==='recovery'?'RTB':'OBJ',mark.x,mark.y-20,c.strokeStyle,13)}
  else{const sign=mark.d<0?-1:1,dx=(mark.x-mid)*sign,dy=(mark.y-h/2)*sign,angle=Math.atan2(dy,dx),radius=Math.min(w,h)*.34,x=mid+Math.cos(angle)*radius,y=h/2+Math.sin(angle)*radius;c.translate(x,y);c.rotate(angle);line(-8,-6,4,0,c.strokeStyle,3);line(4,0,-8,6,c.strokeStyle,3)}
  c.restore()
  const returning=s.phase==='recovery',distance=a.p.distanceTo(missionPoint)
  const name=returning?(s.runway?'RWY '+s.runway.runway:s.mission.recovery.toUpperCase()):s.escort?'ESCORT':s.objective.defend?'DEFEND':'STRIKE'
  const status=returning?(a.gear?'GEAR DOWN':'LOWER GEAR'):(s.missionRemaining+' HOSTILE'+(s.missionRemaining===1?'':'S'))
  const lineY=sm?108:touch?99:74
  label(name+'  '+(distance/1000).toFixed(1)+' KM   /   '+status,mid,lineY,'#a8eeff',14)
  if(!returning&&!s.objective.defend&&a.bombs){
   const standOff=a.groundWeaponRole==='stand-off'
   const range=standOff?12000:Math.max(200,a.speed*Math.sqrt(2*Math.max(0,a.p.y-s.ground(missionPoint.x,missionPoint.z))/9.81))
   const aligned=forward(a.q).angleTo(missionPoint.clone().sub(a.p))<1.2
   const ready=aligned&&distance<range*1.1&&(standOff||distance>range*.6)
   label(ready?'RELEASE   /   G':(standOff?'STAND-OFF':'GUIDED BOMB')+'   × '+a.bombs,mid,lineY+17,ready?green:gold,13)
  }
  if(returning)label('APPROACH   '+(s.mission.recovery==='carrier'?'140–180':'145–215')+' KT',mid,lineY+17,'#a8eeff',13)
 }
 if(!external&&a.flash>0&&lim(sight)){c.save();c.globalAlpha=.12;fireGlow(X-h*.049,Y+h*.065,h*.028);c.restore()}
 const formation=s.cfg.mode===FREE||s.cfg.mode===SWISS_FREE
 const combat=s.cfg.mode===CONTINUOUS
 const elapsed=s.mission||formation?Math.floor(s.time):Math.max(0,360-Math.floor(s.time))
 const clock=Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0')
 const value=combat?s.wins+'  /  '+s.losses:clock
 const caption=combat?'KILLS   /   LOSSES':s.cfg.mode===SWISS_FREE?'SWISS FREE':formation?'FREE FLIGHT':s.mission?'MISSION':'REMAINING'
 const weapon=s.cfg.rules?'GUNS':!a.msl?'EMPTY':!s.armed?'HOLD':a.ready>=1?'READY':a.ready?'ACQ':'SEARCH'
 const compact=touch||w<850||h<495
 const ink='#edf9ff',dim='#b9d2df',accent='#ffbc59'
 const headText=String(Math.round(heading)%360).padStart(3,'0')+'°'
 const gradient=(x,y,width,height)=>{
  const paint=c.createLinearGradient(x,y,x+width,y)
  paint.addColorStop(0,'#071520dc');paint.addColorStop(1,'#0916209e')
  c.save();c.shadowBlur=0;c.fillStyle=paint;c.fillRect(x,y,width,height)
  line(x,y,x+width,y,'#d8efff6b',1);c.restore()
 }

 const split=!compact&&external
 if(ledger.hidden!==split)ledger.hidden=split
 display({speed,alt,power:Math.round(a.power*100),heading:Math.round(heading)%360,load:a.g,
  session:compact?value:caption+'    '+value+'  ·  '+solarClock(s.time),perf:pr.fps?fps+' FPS · '+view.renderer:'',zoom:g.zoom,
  state:['G '+a.rounds,...(s.cfg.rules?[]:['M '+a.msl,'F '+a.flares,weapon]),...(a.bombs?['B '+a.bombs]:[]),
   ...(compact?[]:['FUEL '+Math.ceil(a.fuel)+'%'])].join(' · ')})
 if(!compact&&external){
  // Scroll the compass continuously across north, even while orbiting.
  const span=Math.min(144,w*.5-322)
  c.save();c.translate(mid,24)
  for(let deg=Math.ceil(heading-30);deg<=heading+30;deg++){
   if(deg%5!==0)continue
   const x=(deg-heading)*span/30
   const bearing=(deg+360)%360
   line(x,0,x,deg%10===0?9:5,'#ffffffcf',1.3)
   if(deg%10===0&&Math.abs(x)>25)
    label(['N','E','S','W'][bearing/90]||String(bearing).padStart(3,'0'),x,21,ink,13)
  }
  gradient(-23,10,46,24)
  line(-5,0,0,6,accent,2);line(0,6,5,0,accent,2)
  label(headText,0,23,ink,17)
  c.restore()
 }
 const power=Math.round(a.power*100)
 const fuel=Math.ceil(a.fuel)
 if(!compact&&external){
  // Group navigation on the left and weapon state on the right, leaving
  // the aircraft, its exhaust and the recovery sightline unobstructed.
  const bottom=h-23
  const panelY=bottom-78
  gradient(20,panelY,243,78)
  gradient(w-236,panelY,216,78)
  function readout(x,key,val,col=ink){
   label(key,x,panelY+14,dim,12,'left')
   label(val,x,panelY+36,col,25,'left')
  }
  readout(34,'SPD   KT',speed)
  readout(112,'ALT   FT',alt)
  readout(197,'LOAD   G',a.g.toFixed(1),Math.abs(a.g)>6?accent:ink)
  label('THR   '+power+'%',34,bottom-14,ink,14,'left')
  for(let i=0;i<15;i++)line(100+i*5,bottom-17,100+i*5,bottom-11,
   i>=a.power*15/1.15?'#efffff40':i>=13?accent:green,3)
  label('FUEL   '+fuel+'%',248,bottom-14,fuel<15?warn:ink,14,'right')
  readout(w-220,'GUN',a.rounds)
  readout(w-155,'MSL',s.cfg.rules?'–':a.msl)
  readout(w-98,'FLARE',s.cfg.rules?'–':a.flares)
  label(weapon,w-220,bottom-14,weapon==='READY'?green:accent,15,'left')
  if(a.bombs)label((a.groundWeaponRole==='stand-off'?'AGM  ':'BOMB  ')+a.bombs,w-126,bottom-14,ink,14,'left')
  if(a.gear)label('GEAR  ↓',w-35,bottom-14,green,14,'right')
 }
 if(split&&g.zoom>1.02)label(g.zoom.toFixed(1)+'×',w-17,h-124,cyan,16,'right')
 let incoming=s.shots.find(m=>m.rocket&&m.a!==a&&!m.groundStrike&&!m.decoy)
 let msg=a.dead&&s.continuous?'RESPAWNING':incoming?'⚠  MISSILE   /   FLARE':a.p.y-s.ground(a.p.x,a.p.z)<96&&!(a.gear&&s.mission&&(s.time<6||s.phase==='recovery'&&a.p.distanceTo(s.recovery)<1600))?'PULL UP':a.speed<(a.performance?.stall||50)*1.15?'STALL':a.reload?'RELOADING   /   '+a.reload.toFixed(1)+' S':s.time<s.until?s.message:''
 if(replay)msg='REPLAY    /    '+replay
 if(msg){let y=Math.max(s.mission?(sm?152:touch?141:118):touch?105:80,h*.177)
 c.font='16px Fly';let span=Math.min(w-12,Math.max(170,c.measureText(msg).width+34))
 slab(mid-span/2,y-14,span,28);label(msg,mid,y,incoming?warn:gold,16)}
 if(a.damage&&!a.dead)label(a.engine?'ENGINE FIRE':a.wing?'WING DAMAGE':'TAIL DAMAGE',mid,h*.76,warn,17)
 c.restore()
 }}
