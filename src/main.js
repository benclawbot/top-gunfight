import {flightPrefs,CONTINUOUS,FREE,Duel,vec,clamp,sat,rad,qrot} from './sim.js'
import {makeView,Gaze} from './view.js'
import {Controller} from './pad.js'
import {Engine} from './audio.js'
import {instruments} from './hud.js'
const $=i=>document.getElementById(i), hud=instruments($('hud')),pad=new Controller(),audio=new Engine()
const defaults={air:0,mode:CONTINUOUS,entry:0,rules:0,level:1,auto:false,open:false,expert:false,sound:true,chase:false,clean:false,touch:'Auto',look:1,follow:10,mark:true,lead:true,invert:false,returnOrbit:true,fps:false,motion:.65,quality:0,canopyRain:false,profiles:{}}
const camera={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:90,distance:36,height:7,offset:0,lens:68,roll:1}
let saved={};try{saved=JSON.parse(localStorage.topGunfight||'{}')}catch{}
let pr={...defaults,...flightPrefs(saved)}
const profile=()=>{let high=s?.cfg.entry===2
 let id=pr.air+'_'+(innerWidth<innerHeight?'v':'h')+(high?'_high':'')
 return pr.profiles[id]??(pr.profiles[id]={...camera,...(high?{height:42,distance:82,roll:.1,lens:76}:{})})}
function save(){try{localStorage.topGunfight=JSON.stringify(pr)}catch{}}
let state='menu',page='',s,g,r,prev,loaded=false,touch=false,fps=60,scale=1,acc=0,history=[],idx=0,round=1,scores=[0,0],replayClock=0,lastShot=0,backTo='',preview=false,waiting=false
let keys={},left={},right={},drag=null,fire=false,focus=null,now=()=>performance.now()
function fullscreen(){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{})}
const items={air:['F-14B Tomcat','F/A-18F Super Hornet'],mode:['Quick duel','Three rounds','Free flight','Continuous'],rules:['Guns + missiles','Guns only'],entry:['Coastal merge','Hotel pass','Above clouds','Pursuit']}
function refresh(){
 for(let [k,list] of Object.entries(items))$(k).querySelector('span').textContent=list[pr[k]]
 $('sound').textContent='Sound '+(pr.sound?'on':'off')
 $('load').textContent=loaded?'READY':waiting?'Loading…':'Preparing flight…'
 touch=pr.touch==='On'||pr.touch==='Auto'&&(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0)
 $('touch').hidden=!touch||state!=='fly'||pr.clean
 $('bar').hidden=(state!=='fly'||pr.clean)&&state!=='replay';$('bar').classList.toggle('replaying',state==='replay')
 $('flare').hidden=$('missile').hidden=!!pr.rules
 $('menu').hidden=state!=='menu'&&!(state==='modal'&&backTo==='menu')
 $('modal').hidden=!['modal','end'].includes(state)
 $('world').hidden=$('hud').hidden=!$('menu').hidden
 if(g)$('cam').textContent=g.chase?'PILOT':'CHASE'
 save()
}
for(let [k,l] of Object.entries(items))$(k).onclick=()=>{pr[k]=(pr[k]+1)%l.length;refresh()}
$('sound').onclick=()=>{pr.sound=!pr.sound;refresh()}
function clear(){keys={};left={};right={};drag=null;fire=false;for(let i of ['left','right'])$(i).querySelector('i').style.transform='';$('gun').classList.remove('down')}
function fly(reset=true){
 fullscreen()
 if(pr.sound)try{audio.start()}catch{}
 if(!loaded){waiting=true;refresh();return}
 waiting=false
 if(reset){scores=[0,0];round=1}
 history=[];lastShot=-1;acc=0;g=new Gaze();g.chase=pr.chase
 s=new Duel({...pr,entry:pr.mode===1?(pr.entry+round-1)%4:pr.entry,round},r.ground)
 if(s.cfg.entry===2)g.chase=true
 if(s.cfg.entry===1&&!pr.auto&&!g.chase){
  g.yaw=.41;g.pitch=.48;g.heading=qrot(g.pitch,-g.yaw,0)
  g.override=.35;g.zy=g.yaw;g.zp=g.pitch;g.entryLook=true
 }
 state='fly';clear();refresh();prev=now();document.activeElement?.blur();draw()
}
$('fly').onclick=()=>fly()
function act(a){
 if(state==='replay'){if(a==='pause'){s=os;g=og;draw();finish(false)}else if(a==='cam'){g.swap();$('cam').textContent=g.chase?'PILOT':'CHASE'}return}
 if(state!=='fly')return
 if(a==='pause'){dialog('pause');return}
 if(a==='view'){dialog('view');return}
 if(a==='lock'||a==='center'||a==='reset'||a==='eye')g.entryLook=false
 if(a==='lock'){s.toggle();g.track=true;g.override=0;if(!s.a.lock)g.center()}
 if(a==='missile')s.launch(s.a)
 if(a==='flare')s.flare(s.a)
 if(a==='eye'){if(!s.a.lock){s.toggle();g.track=true}else if(g.track)g.center();else {g.track=true;g.override=0}}
 if(a==='center'||a==='reset')g.center(a==='reset')
 if(a==='cam'){g.swap();pr.chase=g.chase;refresh()}
 if(a==='clean'){pr.clean=!pr.clean;refresh()}
}
for(let id of ['lock','cam','eye','pause','missile','flare'])$(id).onclick=()=>act(id)
$('fs').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else fullscreen()}
$('manual').onclick=()=>dialog('help');$('prefs').onclick=()=>dialog('prefs')
function button(text,id,hot=false){return '<button data-do="'+id+'" class="'+(hot?'hot':'')+'">'+text+'</button>'}
function option(name,k,options){
 let value=pr[k]
 return '<label>'+name+(options?'<select data-key="'+k+'">'+options.map((v,i)=>'<option '+((i===value||v===value)?'selected':'')+'>'+v+'</option>').join('')+'</select>':'<input type="checkbox" data-key="'+k+'" '+(value?'checked':'')+'>')+'</label>'}
function slider(title,k,l,h,step=1){
 let n=k in camera?profile()[k]:pr[k]
 return '<label>'+title+' <output>'+n+'</output><input type="range" min="'+l+'" max="'+h+'" step="'+step+'" value="'+n+'" data-key="'+k+'"></label>'}
function resume(){
 if(state==='end'){home();return}
 state=backTo||'menu';page='';focus=null;clear();refresh();prev=now();document.activeElement?.blur()
}
function home(){state='menu';s=null;g=null;history=[];og=os=null;pr.clean=false;clear();refresh()}
function finish(add=true){
 if(add&&s.outcome!=='Draw')scores[s.outcome==='Victory'?0:1]++
 state='end';page='end';clear();$('modal').classList.remove('view')
 let series=pr.mode===1
 $('card').innerHTML='<h1>'+s.outcome+'</h1><p>'+(s.cause||'Time limit')+' · '+Math.floor(s.time)+' seconds · '+s.hits+' hits'+(series?'<br>Round '+round+' of 3 &nbsp; '+scores.join(' – '):'')+'</p>'+button(series&&round<3?'Next round':'Fly again','again',1)+(history.length?button('Replay last '+Math.min(20,Math.ceil(s.time))+' seconds','replay'):'')+button('Flight setup','home')
 refresh();focus=null
}
function dialog(p){
 if(state!=='modal')backTo=state
 state='modal';page=p;clear();focus=null
 const op=option,sl=slider,b=button
 let content=''
 if(p==='pause')content='<h1>Paused</h1><p>'+items.air[pr.air]+' · '+items.mode[pr.mode]+'</p>'+b('Resume','resume',1)+b('Adjust view','view')+b('Controls','help')+b('Settings','prefs')+b('Restart flight','restart')+(s.continuous?b('End flight','endflight'):'')+b('Flight setup','home')
 if(p==='help')content='<h1>Flight controls</h1><table><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>'+
 [['Pitch / roll','Left stick','W S / A D'],['Throttle + / –','RT / LT','R / F'],['Rudder','D-pad L / R','Q / E'],['Cannon','A','Space'],['Missile','B','M'],['Flares','LB','X'],['Lock target','X','T'],['Follow / hold view','RB','H'],['Camera','Y','C'],['Look','Right stick','Drag'],['Zoom','Hold R3 + ↑ ↓','Wheel'],['Recenter','Tap R3','V'],['Reset zoom','Double R3','Z'],['View setup','View','Tab'],['Pause','Menu','P / Esc']].map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table><p>Continuous keeps you flying after a loss and brings in new opponents. The score shows kills and losses. Pause and choose End flight to see your replay. Quick duel ends after one encounter.</p><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>'+b('Done','back',1)
 if(p==='prefs')content='<h1>Settings</h1>'+op('Sound','sound')+op('Touch controls','touch',['Auto','On','Off'])+op('Opponent','level',['Rookie','Veteran','Ace'])+op('Start locked','auto')+op('Missiles before merge','open')+op('Expert flight','expert')+op('Invert pitch','invert')+op('Target marker','mark')+op('Cannon lead cue','lead')+op('Show FPS','fps')+op('Rendering','quality',['Adaptive','Performance','High detail'])+op('Canopy rain (visual)','canopyRain')+sl('Look sensitivity','look',.4,2.4,.1)+sl('Tracking speed','follow',4,18)+sl('Head motion','motion',0,1,.05)+b('Done','back',1)
 if(p==='view'){
 content='<h1>'+(g.chase?'Chase view':'Pilot view')+'</h1>'+b(g.chase?'Switch to cockpit':'Switch to chase','swap')+(g.chase?sl('Distance','distance',18,90)+sl('Height','height',0,50)+sl('Offset','offset',-9,9)+sl('Field of view','lens',40,100)+sl('Roll follow','roll',0,1,.05)+op('Return orbit','returnOrbit'):sl('Field of view','fov',55,115)+sl('Seat height','y',-10,11)+sl('Fore / aft','z',-13,13)+sl('Lean','x',-11,11)+sl('Pitch','pitch',-24,24)+sl('Yaw','yaw',-45,45)+sl('Head tilt','tilt',-25,25))+b('Save preset','save')+b('Recall preset','recall')+b('Reset view','reset')+b('Resume','resume',1)
 }
 $('card').innerHTML=content;$('card').scrollTop=0;refresh()
 $('modal').classList.toggle('view',p==='view')
 if(s&&p==='view')draw()
}
$('card').oninput=e=>{
 let t=e.target,k=t.dataset.key;if(!k)return
 let v=t.type==='checkbox'?t.checked:t.type==='select-one'?k==='touch'?t.value:t.selectedIndex:+t.value
 if(k in camera)profile()[k]=v;else pr[k]=v
 if(t.type==='range')t.previousElementSibling.textContent=v
 if(k==='sound'&&pr.sound)try{audio.start()}catch{}
 if(s){s.cfg.level=pr.level;s.cfg.expert=pr.expert;draw()}save()
}
function back(){if(state==='end')home();else if(backTo==='fly'&&page!=='pause')dialog('pause');else resume()}
$('card').onclick=e=>{
 let a=e.target.dataset.do;if(!a)return
 if(a==='back')back()
 else if(a==='resume')resume()
 else if(a==='home')home()
 else if(a==='restart')fly()
 else if(a==='endflight'){
  s.outcome='Flight complete'
  s.cause=pr.mode===FREE?'Free flight':s.wins+' kills · '+s.losses+' losses'
  os=s;og=g;finish(false)
 }
 else if(a==='again'){if(pr.mode===1&&round<3){round++;fly(false)}else fly()}
 else if(a==='swap'){g.swap();pr.chase=g.chase;dialog('view')}
 else if(['reset','save','recall'].includes(a)){
 let key='saved'+pr.air+g.chase+(innerWidth<innerHeight?'v':'h')
 if(a==='save'){pr[key]={...profile()};e.target.textContent='Preset saved';save()}
 else{Object.assign(profile(),a==='reset'?camera:pr[key]||camera);g.center(true);dialog('view')}}
 else if(a==='replay'){state='replay';replayClock=0;idx=0;refresh();$('bar').hidden=false;$('bar').classList.add('replaying')}
 else dialog(a)
}
function navigate(action){
 let list=Array.from(document.querySelectorAll((state==='menu'?'#hangar':'#card')+' :is(button,input,select)')).filter(el=>!el.disabled)
 if(action==='back'){if(state!=='menu')back();return}
 if(action==='continue'){if(state==='menu')fly();else if(state==='modal')resume();return}
 let i=list.indexOf(focus)
 if(i===-1)i=state==='menu'?list.indexOf($('fly')):0
 if(action==='enter'){list[i]?.click();return}
 if(['plus','minus'].includes(action)&&['range','select-one'].includes(list[i]?.type)){
 let t=list[i];if(t.type==='range')action==='plus'?t.stepUp():t.stepDown();else t.selectedIndex=clamp(t.selectedIndex+(action==='plus'?1:-1),0,t.length-1)
 t.dispatchEvent(new Event('input',{bubbles:true}));return}
 if(!['prev','next','minus','plus'].includes(action))return
 focus=list[(i+(['next','plus'].includes(action)?1:-1)+list.length)%list.length];focus.focus()
}
let binds={KeyC:'cam',KeyT:'lock',KeyH:'eye',KeyM:'missile',KeyX:'flare',KeyV:'center',KeyZ:'reset',KeyP:'pause',Escape:'pause',Tab:'view',KeyU:'clean'}
addEventListener('keydown',e=>{
 if(state==='menu'||state==='modal'||state==='end'){if(e.code==='Escape'&&state!=='menu')back();return}
 e.preventDefault();keys[e.code]=true
 if(!e.repeat&&binds[e.code])act(binds[e.code])})
addEventListener('keyup',e=>keys[e.code]=false)
function capture(el,down,move,up){
 let id=null;el.onpointerdown=e=>{if(id!==null)return;id=e.pointerId;el.setPointerCapture(id);down(e)}
 el.onpointermove=e=>{if(e.pointerId===id)move(e)}
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>{if(id===e.pointerId){id=null;up(e)}}
}
for(let name of ['left','right']){
 let el=$(name),t,mode,box,last=-1e4
 function dragStick(e){
 let x=2*(e.clientX-box.left)/box.width-1,y=2*(e.clientY-box.top)/box.height-1,k=Math.max(1,Math.hypot(x,y))
 x/=k;y/=k
 if(!mode&&(Math.abs(x)+Math.abs(y)>.14||now()-t>250))mode=now()-t>250?'zoom':'look'
 if(name==='left')left={x,y};else right=mode==='zoom'?{z:-y}:mode?{x,y}:{}
 el.querySelector('i').style.transform='translate('+x*87+'%,'+y*87+'%)'
 }
 capture(el,e=>{box=el.getBoundingClientRect();t=now();mode=null;dragStick(e)},dragStick,()=>{
 el.querySelector('i').style.transform=''
 if(name==='left')left={};else{
 if(!mode&&now()-t<250){act(now()-last<380?'reset':'center');last=now()}
 right={};el.querySelector('span').textContent='LOOK'}})
 if(name==='right')setInterval(()=>{if(right.z!=null)el.querySelector('span').textContent='ZOOM'},100)
}
capture($('gun'),()=>{fire=true;$('gun').classList.add('down')},()=>{},()=>{fire=false;$('gun').classList.remove('down')})
function power(e){let bb=$('power').getBoundingClientRect();s.a.power=sat(1-(e.clientY-bb.top)/bb.height)*1.15}
capture($('power'),power,power,()=>{})
capture($('world'),e=>drag=[e.clientX,e.clientY],e=>{
 if(!drag||!g||state!=='fly')return;g.entryLook=false
 let x=(e.clientX-drag[0])*.004*pr.look/g.zoom,y=(e.clientY-drag[1])*.004*pr.look/g.zoom
 if(g.chase){g.orbitX+=x;g.orbitY=clamp(g.orbitY+y,-1.4,1.4)}
 else{if(!g.override){g.zy=g.yaw;g.zp=g.pitch}g.zy+=x;g.zp=clamp(g.zp-y,-1.55,1.55)}
 g.override=1;drag=[e.clientX,e.clientY]},()=>drag=null)
addEventListener('wheel',e=>{if(g&&state==='fly')g.desired=clamp(g.desired*Math.exp(-e.deltaY*.0019),1,4)},{passive:true})
function leave(){clear();if(state==='fly')dialog('pause')}
addEventListener('blur',leave);document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()})
addEventListener('resize',()=>{refresh();if(s)draw()})
function draw(){
 if(!r||!s)return
 let q=pr.quality===1?.59:pr.quality===2?1.27:scale
 if(!r.gpu&&!pr.quality)q=Math.min(q,Math.sqrt(525000/(innerWidth*innerHeight)))
 let v=r.render(s,g,{...pr,...profile()},innerWidth,innerHeight,q)
 hud(s,g,pr,v,Math.round(fps),state==='replay'?Math.max(1,Math.round(history.at(-1)[0].time-s.time))+' S':null,touch)
 $('lock').classList.toggle('on',s.a.lock);$('lock').textContent=s.a.lock?'UNLOCK':'LOCK'
 $('eye').classList.toggle('on',s.a.lock&&g.track)
 $('missile').classList.toggle('ready',s.a.ready>=1);$('power').querySelector('i').style.height=100*s.a.power/1.15+'%'
}
function planeCopy(p){return {...p,p:p.p.clone(),q:p.q.clone(),v:p.v.clone()}}
function record(){
 if(s.time-lastShot<1/24-1e-6)return
 lastShot=s.time
 // The replay needs only visible rounds and effect positions. Do not retain
 // simulation objects or duplicate every invisible projectile for 20 seconds.
 let a=planeCopy(s.a),b=planeCopy(s.b)
 let shots=s.shots.filter(m=>m.rocket||m.tracer).map(m=>({rocket:m.rocket,tracer:m.tracer,p:m.p.clone(),v:m.v.clone(),a:m.a===s.a?a:b,decoy:!!m.decoy}))
 let effects=s.effects.map(({kind,life,max,size,p})=>({kind,life,max,size,p:p.clone()}))
 history.push([{...s,a,b,shots,effects},{...g,heading:g.heading.clone()}])
 while(history.length>480||history[0][0].time<s.time-20)history.shift()
}
let og,os,adapt=0,down=k=>keys[k]?1:0
function loop(t){
 // Keep the frame pump alive if an individual peripheral or draw call fails.
 requestAnimationFrame(loop)
 let delta=(t-prev)*.001||.016,dt=clamp(delta,0,.17);prev=t
 let player
 try{player=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}
 let active=state==='fly'||state==='replay',p=pad.poll(player,t,!active)
 if(state==='menu')$('padState').textContent=player?'CONTROLLER CONNECTED':'SOLO'
 for(let e of p.events)active?act(e):navigate(e)
 if(state==='fly'){
 let u={roll:clamp((left.x||0)+(p.roll||0)+down('KeyD')-down('KeyA')+down('ArrowRight')-down('ArrowLeft')),
 pitch:clamp((left.y||0)+(p.pitch||0)+down('KeyS')-down('KeyW')+down('ArrowDown')-down('ArrowUp'))*(pr.invert?-1:1),
 yaw:clamp((p.yaw||0)+down('KeyE')-down('KeyQ')),throttle:(p.throttle||0)+down('KeyR')-down('KeyF'),
 fire:fire||(active&&p.fire)||keys.Space,lookX:(p.lookX||0)+(right.x||0),lookY:(p.lookY||0)+(right.y||0),zoom:(p.zoom||0)+(right.z||0)}
 if(keys.ShiftLeft)s.a.power=1.15
 const life=s.life
 acc+=dt
 while(acc>=1/120){s.step(1/120,u);acc-=1/120}
 if(s.life!==life){
   g.center(true);g.yaw=g.pitch=0;g.track=true;g.entryLook=false;g.wasLocked=false
 }
 if(g.entryLook){
 if(s.a.lock||g.chase||u.lookX||u.lookY||u.zoom||u.roll||u.pitch||u.fire){g.entryLook=false;if(!s.a.lock&&!u.lookX&&!u.lookY)g.center()}
 else if(s.time>.37){let k=sat(1-(s.time-.37)/1.16);k=k*k*(3-2*k);g.zy=.41*k;g.zp=.48*k;if(!k)g.entryLook=false}}
 g.step(s,u,pr,dt)
 for(let [tag,far] of s.events)if(pr.sound)audio.event(tag,far)
 s.events.length=0
 record();draw()
 fps=fps*.94+.06/Math.max(.004,delta)
 if(++adapt%16===0)scale=clamp(scale+(fps<44?-.085:fps>56?.04:0),r.gpu?.68:.49,Math.min(1.36,devicePixelRatio))
 if(s.outcome){os=s;og=g;finish()}
 }else if(state==='replay'){
 replayClock+=dt
 while(idx<history.length&&history[idx][0].time-history[0][0].time<replayClock-.03)idx++
 if(idx>=history.length){s=os;g=og;draw();finish(false)}
 else{let z=history[idx];s=z[0];let chase=g.chase;g=Object.assign(new Gaze(),z[1]);g.chase=chase;draw()}}
 audio.run(s,g?.chase,state==='fly'&&pr.sound)
}
refresh();requestAnimationFrame(loop)
makeView($('world')).then(view=>{r=view;loaded=true;refresh();if(waiting)fly()}).catch(e=>{ $('load').textContent='Flight unavailable · reload';throw e })
