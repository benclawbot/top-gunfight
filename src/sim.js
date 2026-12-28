import {Vector3 as V,Quaternion as Q,Euler} from 'three'
export {V,Q,Euler}
export const pi=Math.PI,rad=pi/180,clamp=(n,a=-1,b=1)=>Math.max(a,Math.min(b,n)),sat=n=>clamp(n,0,1),blend=(a,b,t)=>a+(b-a)*t,damp=(a,b,k,dt)=>blend(a,b,1-Math.exp(-dt*k)),vec=(x,y,z)=>new V(x,y,z),qrot=(x,y,z)=>new Q().setFromEuler(new Euler(x,y,z,'YXZ')),forward=q=>vec(0,0,-1).applyQuaternion(q)
export function field(arr){
 return (x,z)=>{
 let u=x/62.5+256,v=z/62.5+256,i=Math.floor(u),j=Math.floor(v)
 if(i<0||j<0||i>510||j>510)return 0
 let k=i+512*j;return Math.max(0,blend(blend(arr[k],arr[k+1],u-i),blend(arr[k+512],arr[k+513],u-i),v-j)/8)
 }}
export function random(seed=12){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export function clouds(){
 let rand=random(127),list=[]
 for(let i=0;i<118;i++){
 let x=rand()*34000-17000,z=rand()*34000-17000,y=rand()*1250+1550,w=500+rand()*2250
 if(Math.abs(x)<2000&&Math.abs(z)<6200)continue
 list.push({pos:vec(x,y,z),w})
 }
 // Higher, broken trade-wind clouds over the eastern lagoon.
 for(let [x,z,y,w] of [[2550,1960,2150,1690],[3750,2850,2510,980],[4200,1770,2210,780],[5150,-990,2640,1640],[6580,2480,2280,1320],[7510,1390,2480,980],[6460,320,2330,870],[7950,-700,2400,1730],[3880,-570,2190,1100],[2830,1030,2450,720],[6300,3280,2610,730],[3080,2850,2150,1530]])list.push({pos:vec(x,y,z),w})
 return list
}
export const cloudbank=clouds()
function plane(type,x,y,z,yaw,roll=0){
 let q=qrot(0,yaw,roll)
 return {type,p:vec(x,y,z),q,v:forward(q).multiplyScalar(227),speed:227,power:.79,rpm:.79,g:1,pr:0,rr:0,yr:0,th:0,rounds:650,msl:2,flares:6,gun:0,ready:0,cool:0,flareCool:0,damage:0,wing:0,engine:0,tail:0,dead:false,lock:false,los:true,flash:0,sweep:.25,fuel:100}
}
export function local(a,p){return p.clone().sub(a.p).applyQuaternion(a.q.clone().invert())}
export function lineVisible(a,b,ground){
 const v=b.clone().sub(a),dist=v.length()
 if(dist>16000)return false
 for(let t=70/dist;t<1;t+=70/dist){if(ground(a.x+v.x*t,a.z+v.z*t)>a.y+v.y*t)return false}
 if(Math.max(a.y,b.y)>1250&&Math.min(a.y,b.y)<3600)for(let c of cloudbank){
 let p=c.pos.clone().sub(a),t=sat(p.dot(v)/(dist*dist||1));p.addScaledVector(v,-t);p.y*=2
 if(p.length()<c.w*.225)return false}
 return true
}
function fly(a,u,dt,assist){
 let f=forward(a.q),up=vec(0,1,0).applyQuaternion(a.q),s=a.v.length(),horn=a.type===1
 a.power=clamp(a.power+(u.throttle||0)*dt*.55,0,1.15)
 a.rpm=damp(a.rpm,a.power,2.4,dt)
 a.fuel=Math.max(0,a.fuel-dt*(.03+a.rpm*.07+Math.max(0,a.rpm-1)*1.3))
 a.sweep=damp(a.sweep,sat((s-152)/183),.95,dt)
 let lift=sat((s-47)/(horn?96:110)),rate=(horn?.55:.49)*lift*clamp(222/s,.58,1.15)*(1-.55*a.tail)
 let pull=clamp(u.pitch||0)
 let bank=vec(1,0,0).applyQuaternion(a.q).y
 let rr=-(u.roll||0)*(horn?2.45:2.16)*(.26+.74*lift)+a.wing*.32
 let pr=pull*rate*(pull<0?.65:1)-.38*(1-lift)-.035*a.tail
 if(assist){pr+=.042*(up.y-1);if(Math.abs(u.roll||0)<.01&&Math.abs(bank)<.19&&up.y>.65)rr-=bank*1.65}
 a.pr=damp(a.pr,pr,5,dt);a.rr=damp(a.rr,rr,6,dt)
 a.yr=damp(a.yr,-(u.yaw||0)*.25*lift+bank*(assist?.105:.042)+a.engine*.033,4,dt)
 a.q.multiply(qrot(a.pr*dt,a.yr*dt,a.rr*dt)).normalize()
 // Velocity trails the nose at high incidence. Thrust, induced drag and climb trade energy.
 let aoa=a.v.angleTo(f),target=forward(a.q)
 a.g=clamp(up.y+a.pr*s/9.81,-5,10)
 let thrust=(a.fuel>0?(a.rpm*24+Math.max(0,a.rpm-1)*91):0)*(1-Math.abs(a.engine)*.45)
 let drag=3.1+s*s*(horn?.000304:.00032-.000038*a.sweep)+Math.abs(pull)**2*(horn?18:14)+aoa*37+a.damage*.04
 s=clamp(s+(thrust-drag-9.81*f.y)*dt,48,426)
 a.v.normalize().lerp(target,1-Math.exp(-dt*(3.25+3.1*lift)))
 a.v.y-=(1-lift)*dt*.22
 a.v.setLength(s);a.speed=s;a.p.addScaledVector(a.v,dt)
}
// Position sampled from the actual wing sweep rather than the fuselage center.
// The short immutable history also belongs to each recorded replay frame.
export const WAKE_SAMPLES=20
export function wingWake(p,t){
 const sweep=p.type?0:p.sweep*.69,span=(p.type?6.6:9.55)-2.1,tip=p.type?3.87:4.06
 const cs=Math.cos(sweep),sn=Math.sin(sweep),X=2.1+span*cs-tip*sn,Z=tip*cs+span*sn
 const tipAt=side=>vec(X*side,.27,Z).applyQuaternion(p.q).add(p.p)
 return {t,left:tipAt(-1),right:tipAt(1),strength:sat((Math.abs(p.g)-3.4)/3.3)*sat((p.speed-85)/88)}
}
export const FREE=2, CONTINUOUS=3
export function flightPrefs(saved={}){
 // Single duels used to be the default, so old saves contain mode 0 even
 // when the player never made a mission selection. Migrate once.
 let mode=saved.mode??CONTINUOUS
 if(mode===0&&!saved.missionVersion)mode=CONTINUOUS
 return {...saved,mode,missionVersion:2}
}
function levelControl(p,ground,goal){
 let bank=vec(1,0,0).applyQuaternion(p.q).y,up=vec(0,1,0).applyQuaternion(p.q).y
 let target=goal
 for(let i=1;i<=6;i++)target=Math.max(target,ground(p.p.x+p.v.x*i,p.p.z+p.v.z*i)+200)
 let angle=Math.atan2(bank,up)
 let rise=clamp((target-p.p.y)*.0012,-.12,.52)
 return {roll:clamp(angle*1.65),pitch:up>.25?clamp((rise-forward(p.q).y)*3.9):0}
}
export class Duel{
 constructor(cfg={},ground=()=>0){
 this.cfg=cfg;this.ground=ground;this.time=0;this.effects=[];this.shots=[];this.events=[];this.seed=random(82+(cfg.round||0)*17);this.n=0;this.lost=0;this.near=false;this.until=0;this.message='';this.outcome=null;this.hits=0;this.decoys=0;this.gunHits=0;this.fin=0;this.cause='';this.lastSeen=null;this.dry=0
 this.continuous=cfg.mode===CONTINUOUS||cfg.mode===FREE
 this.wins=0;this.losses=0;this.waveStart=0;this.life=0;this.waves=1;this.kill=false
 this.initialAssist=cfg.mode===FREE&&!cfg.expert&&(cfg.entry===1||cfg.entry===2)
 let low=cfg.entry===1,high=cfg.entry===2,pursuit=cfg.entry===3,free=cfg.mode===2,alt=low?145:high?4160:pursuit?1320:1680
 let x=low?-240:high?4890:560,z=low?1450:high?3490:3020
 this.a=plane(cfg.air||0,x,alt,z,low?-.16:high?-.13:0,low?-1.05:high?-.43:0)
 this.b=plane(cfg.air?0:1,x+(free?35:pursuit?7:low?90:180),alt+(free?6:pursuit?2:68),z-(free?95:pursuit?345:low?2200:4950),free||pursuit?0:pi)
 if(low&&!free){this.b.p.set(285,225,-1640)}
 if(high){
 this.a.q=qrot(-.46,-.13,-.43);this.a.v=forward(this.a.q).multiplyScalar(this.a.speed)
 this.b.p.set(4900,4090,3398);this.b.q=qrot(-.4,.28,.8);this.b.v=forward(this.b.q).multiplyScalar(260)
 }
 if(cfg.rules)for(let p of [this.a,this.b])p.flares=p.msl=0
 this.armed=!!(high||pursuit||free||cfg.open);this.dist=this.a.p.distanceTo(this.b.p)
 this.b.lock=!free;this.a.lock=!!cfg.auto
 this.tip(free?'FORMATION   /   FREE FLIGHT':pursuit?'PURSUIT   /   WEAPONS LIVE':high?'DIVE   /   WEAPONS LIVE':low?'LOW PASS   /   WATCH ALTITUDE':'MERGE   /   LOCK TARGET',2.4)
 }
 tip(s,t=1.5){this.message=s;this.until=this.time+t}
 emit(name,who=0){this.events.push([name,who])}
 toggle(){if(this.a.lock){this.a.lock=false;this.tip('TARGET RELEASED',.7)}
 else if(this.a.los&&!this.b.dead){this.a.lock=true;this.emit('lock');this.tip('VISUAL LOCK',.7)}
 else this.tip('NO VISUAL')}
 flare(a){
 if(a.dead||a.flareCool>0)return
 if(a.flares===0){if(a===this.a)this.tip('NO FLARES');return}
 a.flares--;a.flareCool=.65;this.emit('flare',a===this.b)
 for(let i=-3;i<=3;i+=2){
 let v=vec(i*13,-12-this.seed()*20,38+25*this.seed()).applyQuaternion(a.q).addScaledVector(a.v,.55)
 this.fx('flare',a.p.clone().addScaledVector(forward(a.q),-6),v,2.4,1.2)}
 for(let m of this.shots)if(m.rocket&&m.a!==a&&!m.decoy&&m.p.distanceTo(a.p)<3000&&this.seed()<.78){
 m.decoy=this.effects[this.effects.length-1];this.decoys++;if(a===this.a)this.tip('MISSILE DIVERTED')}
 }
 fx(kind,p,v,life,size){let e={kind,p:p.clone(),v,life,max:life,size};this.effects.push(e);return e}
 launch(a){
 if(a.dead)return
 if(a.ready<1||a.msl<1||a.cool>0||!this.armed||!a.lock){
 if(a===this.a)this.tip(!a.msl?'MISSILES EMPTY':!this.armed?'HOLD UNTIL MERGE':!a.lock?'LOCK A TARGET':a.cool>0?'CYCLING':'ACQUIRE IN FORWARD SIGHT');return}
 a.msl--;a.ready=0;a.cool=2
 let p=vec(a.msl?-3:3,-1,-2).applyQuaternion(a.q).add(a.p)
 this.shots.push({a,p,v:forward(a.q).multiplyScalar(a.speed+160),life:9,rocket:true})
 this.emit('launch',a===this.b);if(a===this.a)this.tip('MISSILE AWAY')
 }
 fire(a,dt){
 if(a.dead||a.gun>0||a.rounds<=0)return
 a.rounds--;a.gun=.025;a.flash=.052
 let f=forward(a.q),p=a.p.clone().addScaledVector(f,10)
 f.x+=(this.seed()-.5)*.009;f.y+=(this.seed()-.5)*.009;f.z+=(this.seed()-.5)*.009
 this.shots.push({p,v:f.multiplyScalar(990).add(a.v),a,life:2.1,rocket:false,tracer:a.rounds%3===0})
 if(a.rounds%3===0)this.emit('gun',a===this.b)
 }
 hurt(a,amount,reason){
 if(a.dead)return
 let player=a===this.a
 if(!player&&(reason==='Cannon'||reason==='Missile')){a.hitByPlayer=true;this.hits++;if(reason==='Cannon')this.gunHits++;this.tip('HIT   /   '+reason.toUpperCase(),.45)}
 a.damage+=amount
 let part=this.seed()
 if(part<.32)a.tail=1;else if(part<.64)a.wing=this.seed()<.5?-1:1;else a.engine=this.seed()<.5?-1:1
 if(player){this.emit('hit');this.tip(a.engine?'ENGINE FIRE':a.wing?'WING DAMAGE':'STABILIZER HIT')}
 if(a.damage>=100){a.dead=true;this.emit('boom',!player);this.cause=reason;if(!player)this.kill=!!a.hitByPlayer&&['Cannon','Missile','Engine fire'].includes(reason);this.fx('boom',a.p,a.v.clone().multiplyScalar(.38),1.6,45)
 for(let i=0;i<18;i++)this.fx('spark',a.p,vec(this.seed()-.5,this.seed()-.5,this.seed()-.5).multiplyScalar(120).addScaledVector(a.v,.4),1.1+this.seed(),3)}
 }
 ai(dt){
 let {a,b,time:t,dist:d,cfg}=this,level=cfg.level??1
 if(cfg.mode===FREE)return levelControl(b,this.ground,Math.max(800,a.p.y+75))
 t-=this.waveStart
 let predicted=a.p.clone().addScaledVector(a.v.clone().sub(b.v),Math.min(1,d/1060))
 if(b.los)this.lastSeen=predicted.clone()
 else predicted=this.lastSeen?.clone()||b.p.clone().add(b.v)
 let avoid=0
 for(let i=1;i<=5;i++)avoid=Math.max(avoid,this.ground(b.p.x+b.v.x*i,b.p.z+b.v.z*i)+260-b.p.y-b.v.y*i*(b.v.y<0?1.04:.65))
 let incoming=this.shots.find(m=>m.rocket&&m.a===a&&!m.decoy)
 if(incoming&&incoming.life<8.5&&incoming.p.distanceTo(b.p)<1100&&this.n%23===0&&b.flareCool<=0&&this.seed()<[.07,.23,.47][level])this.flare(b)
 let L=local(b,predicted),az=Math.atan2(L.x,-L.z),elev=Math.atan2(L.y,Math.hypot(L.x,L.z))
 let bank=vec(1,0,0).applyQuaternion(b.q).y,up=vec(0,1,0).applyQuaternion(b.q).y
 let roll=clamp(az*2.15+bank*1.2),pitch=clamp(elev*3.1+Math.abs(az)*.52)
 if(Math.abs(az)>1.3){roll=clamp(Math.atan2(L.x,L.y)*1.65);pitch=.94}
 if(d<330&&-L.z>0&&Math.abs(az)<.35){roll=.67;pitch=.47}
 if((!this.armed&&d>700)||(cfg.entry===3&&t<2.8)){pitch=0;roll=0}
 if(incoming&&incoming.p.distanceTo(b.p)<1600){roll=Math.cos(t)*.55;pitch=.83}
 // In a steep dive even level wings can give up.y < .4. Use the bank
 // angle instead, and suspend target steering until clear of the terrain.
 if(avoid>0){
  const angle=Math.atan2(bank,up)
  const vertical=Math.hypot(bank,up)<.22
  return {roll:vertical?0:clamp(angle*1.8),
   pitch:vertical||Math.abs(angle)<1.17?clamp(.22+avoid/340):0,
   yaw:0,throttle:clamp((.9-b.power)*8)}
 }
 if(b.p.y>7200)pitch=up>0?-.3:.4
 if(b.los&&t>3&&d<1320&&L.z<0&&Math.hypot(L.x,L.y)<Math.max(14,d*.057)&&Math.sin(t*5)>(.22-level*.28))this.fire(b,dt)
 if(b.ready>=1&&t>[16,12,8][level]&&d>500&&this.n%41===0&&this.seed()<.23+level*.24)this.launch(b)
 return {roll:roll*(.68+level*.14),pitch:pitch*(.73+level*.13),yaw:clamp(az*1.7),throttle:clamp(((d>1600?1.08:.865)-b.power)*8)}
 }
 reinforce(){
 const free=this.cfg.mode===FREE,fallen=this.a.dead,down=this.b.dead
 // Clear projectiles tied to the previous aircraft before the next encounter.
 this.shots=[];this.effects=[];this.lastSeen=null;this.lost=0;this.near=false
 this.fin=0;this.dry=0;this.waveStart=this.time;this.waves++
 if(fallen){
  this.life++;this.losses++
  // A level, unobstructed re-entry over the lagoon avoids a repeated low-pass crash.
  this.a=plane(this.a.type,560,1680,3020,0)
 }
 if(!free&&down&&this.kill)this.wins++
 this.kill=false
 let a=this.a,f=forward(a.q),az=Math.atan2(-f.x,-f.z)
 let rel=vec(free?110:260,0,free?-260:-2850).applyQuaternion(qrot(0,az,0))
 let x=a.p.x+rel.x,z=a.p.z+rel.z
 let height=Math.max(a.p.y+(free?35:100),this.ground(x,z)+420)
 this.b=plane(this.b.type,x,height,z,free?az:az+pi)
 if(this.continuous&&!fallen&&!this.cfg.rules){a.msl=2;a.flares=6;a.cool=0;a.flareCool=0}
 this.b.lock=!free
 this.dist=a.p.distanceTo(this.b.p)
 a.los=this.b.los=lineVisible(a.p,this.b.p,this.ground)
 a.lock=Boolean(this.cfg.auto&&a.los);a.ready=0
 if(this.cfg.rules)for(let p of [a,this.b])p.flares=p.msl=0
 this.armed=free||!!this.cfg.open
 this.tip(free?(fallen?'BACK IN FLIGHT':'FORMATION REJOINED'):
   (fallen?'BACK IN FLIGHT':'NEW OPPONENT')+'   /   '+this.wins+' – '+this.losses,2.1)
 this.cause=''
 }
 step(dt,u={}){
 if(this.outcome)return
 this.time+=dt;this.n++
 let {a,b}=this;this.dist=a.p.distanceTo(b.p)
 if(this.n%6===1){a.los=b.los=!a.dead&&!b.dead&&lineVisible(a.p,b.p,this.ground)}
 if(!a.los){this.lost+=dt;if(this.lost>1&&a.lock){a.lock=false;this.tip('VISUAL LOST')}}else this.lost=0
 if(b.dead||a.dead)a.lock=false
 if(!this.armed){if(this.dist<500)this.near=true
 if(this.time-this.waveStart>15||this.near&&local(a,b.p).z>0){this.armed=true;if(!this.cfg.rules)this.tip('MISSILES LIVE')}}
 for(let p of [a,b]){
 p.cool-=dt;p.gun-=dt;p.flash-=dt;p.flareCool-=dt
 let target=p===a?b:a
 let angle=forward(p.q).angleTo(target.p.clone().sub(p.p))
 let can=p.lock&&p.msl&&p.los&&this.armed&&p.cool<=0&&angle<.34&&this.dist<5300&&this.dist>75&&!target.dead
 let prev=p.ready;p.ready=can?sat(p.ready+dt*1.55):0
 if(p===a&&p.ready===1&&prev<1)this.emit('ready')
 }
 if(this.initialAssist){
  if(u.roll||u.pitch||u.yaw||this.time>5||this.cfg.expert||this.life)this.initialAssist=false
  else u={...u,...levelControl(a,this.ground,this.cfg.entry===2?3650:350)}
 }
 if(this.continuous&&a.rounds===0&&!a.dead){
  a.reload=(a.reload??2.5)-dt
  if(a.reload<=0){a.rounds=650;a.reload=undefined;this.tip('CANNON READY',.75)}
 }
 if(u.fire)this.fire(a,dt)
 let cpu=this.ai(dt)
 for(let p of [a,b]){
 if(p.dead){p.v.y-=dt*23;p.p.addScaledVector(p.v,dt);p.q.multiply(qrot(0,0,dt));continue}
 fly(p,p===a?u:cpu,dt,p!==a||!this.cfg.expert)
 if(this.n%4===0&&(Math.abs(p.g)>3.4||p.wake)){
  const wake=wingWake(p,this.time)
  p.wake=[wake,...(p.wake||[]).slice(0,WAKE_SAMPLES-1)]
  if(!p.wake.some(x=>x.strength>0))p.wake=null
 }
 if(p.p.y<this.ground(p.p.x,p.p.z)+2)this.hurt(p,110,'Terrain')
 else if(p.p.y<102&&Math.abs(p.p.x+35)<19&&Math.abs(p.p.z-1245)<39)this.hurt(p,110,'Hotel impact')
 if(p.engine&&this.n%5===0)this.fx('smoke',p.p,vec(0,4,0),3,8)
 if(p.engine)p.damage+=dt*.32
 if(p.damage>=100)this.hurt(p,1,'Engine fire')
 }
 if(this.dist<10&&!a.dead&&!b.dead){this.hurt(a,120,'Collision');this.hurt(b,120,'Collision')}
 for(let m of this.shots){
 let target=m.a===a?b:a
 m.life-=dt
 if(m.rocket){
 let dest=m.decoy?.p||target.p,delta=dest.clone().sub(m.p)
 let v=m.v.length()
 if(m.life>0&&(m.decoy||m.a.los)&&m.v.angleTo(delta)<1.9){
 if(!m.decoy)delta.addScaledVector(target.v,Math.min(1.15,delta.length()/Math.max(v,300))*.86)
 let q=new Q().setFromUnitVectors(m.v.clone().normalize(),delta.normalize()),adj=new Q().rotateTowards(q,dt*1.72)
 m.v.applyQuaternion(adj)}
 m.v.setLength(Math.min(810,v+275*dt))
 if(this.n%3===0)this.fx('trail',m.p,vec(0,1,0),1.55,3.8)
 if(m.decoy&&(m.decoy.life<0||delta.length()<30)){m.life=0;this.fx('boom',m.p,vec(),.42,12)}
 }else m.v.y-=9.81*dt
 let travel=m.v.clone().multiplyScalar(dt),gap=target.p.clone().sub(m.p)
 let closest=gap.clone().addScaledVector(travel,-sat(gap.dot(travel)/(travel.lengthSq()||1))).length()
 m.p.add(travel)
 // A near miss applies splash only as the missile passes the target.
 // Crossing the outer fuse radius while closing must allow a direct hit.
 let contact=m.rocket?closest<17||(closest<27&&gap.dot(travel)<=travel.lengthSq()):closest<10
 if(!target.dead&&!m.decoy&&contact){
 m.life=0;this.hurt(target,m.rocket?(closest<17?108:72):18,m.rocket?'Missile':'Cannon')
 this.fx('boom',m.p,target.v.clone(),.25,4)}
 if(m.p.y<this.ground(m.p.x,m.p.z))m.life=0
 }
 this.shots=this.shots.filter(m=>m.life>0)
 for(let e of this.effects){e.life-=dt;e.p.addScaledVector(e.v,dt);if(e.kind==='flare'){e.v.multiplyScalar(1-.8*dt);e.v.y-=dt*10}}
 this.effects=this.effects.filter(e=>e.life>0)
 // A terrain or building strike is never a player victory. Replace
 // the opponent in the same round even in a single duel or series.
 const uncredited=b.dead&&!this.kill&&!a.dead
 if(this.continuous||uncredited){
  if(a.dead||b.dead){
   if(!this.fin&&uncredited&&this.cfg.mode!==FREE)this.tip('OPPONENT CRASHED   /   NO KILL',1.8)
   if(!this.fin&&a.dead)this.tip(this.cause.toUpperCase()+'   /   RESPAWNING',1.8)
   this.fin+=dt
   if(this.fin>=2)this.reinforce()
  }
  return
 }
 if(a.dead||b.dead){this.fin+=dt;if(this.fin>=2)this.outcome=a.dead&&b.dead?'Draw':a.dead?'Aircraft lost':this.kill?'Victory':'Draw'}
 else if(this.cfg.mode!==2){if(a.rounds+b.rounds+a.msl+b.msl===0&&!this.shots.length)this.dry+=dt
 if(this.time>=360||this.dry>=10)this.outcome='Draw'}
 }
}
