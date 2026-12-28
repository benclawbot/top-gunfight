import {flightPrefs,CONTINUOUS,FREE,MISSION,Duel,vec,clamp,sat,rad,qrot} from './sim.js'
import {makeView,Gaze} from './view.js'
import {Controller} from './pad.js'
import {Engine} from './audio.js'
import {instruments} from './hud.js'
import {AIRFRAMES,MISSIONS,availableAircraft,missionById,loadoutFor,difficultyFor} from './missions.js'
import {AircraftPreview} from './preview.js'
import {FlightModels} from './flight-models.js'
const $=i=>document.getElementById(i), hud=instruments($('hud')),pad=new Controller(),audio=new Engine()
const defaults={air:1,airframeId:'fa-18f',missionId:'deck-shield',missionDifficulty:1,mode:CONTINUOUS,entry:0,rules:0,level:1,auto:false,open:false,expert:false,sound:true,chase:false,clean:false,touch:'Auto',look:1,follow:10,mark:true,lead:true,invert:false,returnOrbit:true,fps:false,motion:.65,quality:0,canopyRain:false,profiles:{}}
const camera={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:90,distance:36,height:7,offset:0,lens:68,roll:1}
let saved={};try{saved=JSON.parse(localStorage.topGunfight||'{}')}catch{}
let pr={...defaults,...flightPrefs(saved)}
const profile=()=>{let high=s?.cfg.entry===2
 let id=pr.air+'_'+(innerWidth<innerHeight?'v':'h')+(high?'_high':'')
 return pr.profiles[id]??(pr.profiles[id]={...camera,...(high?{height:42,distance:82,roll:.1,lens:76}:{})})}
function save(){try{localStorage.topGunfight=JSON.stringify(pr)}catch{}}
let state='menu',page='',s,g,r,prev,loaded=false,touch=false,fps=60,scale=1,acc=0,history=[],idx=0,round=1,scores=[0,0],replayClock=0,lastShot=0,backTo='',preview=false,waiting=false,startingMission=false
let keys={},left={},right={},drag=null,fire=false,focus=null,now=()=>performance.now()
function fullscreen(){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{})}
const AIRFRAME_IDS=Object.keys(AIRFRAMES)
const items={air:AIRFRAME_IDS.map(id=>AIRFRAMES[id].name),mode:['Quick duel','Three rounds','Free flight','Continuous','Missions'],rules:['Guns + missiles','Guns only'],entry:['Coastal merge','Hotel pass','Above clouds','Pursuit']}
const aircraftPreview=new AircraftPreview($('modelPreview'))
const flightModels=new FlightModels($('world'))
function missionAircraft(){return availableAircraft(missionById(pr.missionId))}
function syncMissionAircraft(){if(pr.mode===MISSION&&!missionAircraft().some(item=>item===AIRFRAMES[pr.airframeId]))pr.airframeId=missionById(pr.missionId).aircraft[0];pr.air=AIRFRAMES[pr.airframeId]?.visualType??1}
function updateModelPreview(){if(pr.mode===MISSION&&state!=='fly'&&state!=='replay'){syncMissionAircraft();aircraftPreview.show(AIRFRAMES[pr.airframeId].asset)}else aircraftPreview.hide()}
function refresh(){
 syncMissionAircraft()
 $('air').querySelector('span').textContent=AIRFRAMES[pr.airframeId]?.name||items.air[pr.air]
 $('mode').querySelector('span').textContent=items.mode[pr.mode]||items.mode[3]
 $('rules').querySelector('span').textContent=items.rules[pr.rules]
 if(pr.mode===MISSION){$('entry').querySelector('small').textContent='SORTIE';$('entry').querySelector('span').textContent=missionById(pr.missionId).title}
 else{$('entry').querySelector('small').textContent='START';$('entry').querySelector('span').textContent=items.entry[pr.entry]}
 $('sound').textContent='Sound '+(pr.sound?'on':'off')
 $('load').textContent=loaded?'READY':waiting?'Loading…':'Preparing flight…'
 touch=pr.touch==='On'||pr.touch==='Auto'&&(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0)
 $('touch').hidden=!touch||state!=='fly'||pr.clean
 $('bar').hidden=(state!=='fly'||pr.clean)&&state!=='replay';$('bar').classList.toggle('replaying',state==='replay')
 $('flare').hidden=$('missile').hidden=!!pr.rules
 $('bomb').hidden=state!=='fly'||!s?.cfg.missionId||!s.a.bombs
 $('gear').hidden=state!=='fly'||!s?.cfg.missionId
 $('gear').classList.toggle('on',!!s?.a.gear)
 $('nextTarget').hidden=state!=='fly'||!s?.cfg.missionId||(s?.missionTotal||0)<2
 $('menu').hidden=state!=='menu'&&!(state==='modal'&&backTo==='menu')
 $('modal').hidden=!['modal','end'].includes(state)
 $('world').hidden=$('hud').hidden=!$('menu').hidden
 if(g)$('cam').textContent=g.chase?'PILOT':'CHASE'
 updateModelPreview()
 save()
}
for(let [k,l] of Object.entries(items))if(k!=='air'&&k!=='entry')$(k).onclick=()=>{pr[k]=(pr[k]+1)%l.length;if(k==='mode'&&pr.mode===MISSION)syncMissionAircraft();refresh()}
$('air').onclick=()=>{let pool=pr.mode===MISSION?missionById(pr.missionId).aircraft:AIRFRAME_IDS,index=pool.indexOf(pr.airframeId);pr.airframeId=pool[(index+1)%pool.length];syncMissionAircraft();refresh()}
$('entry').onclick=()=>{if(pr.mode===MISSION){let index=MISSIONS.findIndex(x=>x.id===pr.missionId);pr.missionId=MISSIONS[(index+1)%MISSIONS.length].id;syncMissionAircraft()}else pr.entry=(pr.entry+1)%items.entry.length;refresh()}
$('sound').onclick=()=>{pr.sound=!pr.sound;refresh()}
function clear(){keys={};left={};right={};drag=null;fire=false;for(let i of ['left','right'])$(i).querySelector('i').style.transform='';$('gun').classList.remove('down')}
function fly(reset=true){
 if(pr.mode===MISSION&&!startingMission){dialog('mission');return}
 fullscreen()
 if(pr.sound)try{audio.start()}catch{}
 if(!loaded){waiting=true;refresh();return}
 waiting=false
 if(reset){scores=[0,0];round=1}
 history=[];lastShot=-1;acc=0;g=new Gaze();g.chase=pr.chase
 let cfg={...pr,entry:pr.mode===1?(pr.entry+round-1)%4:pr.entry,round}
 if(pr.mode===MISSION){let mission=missionById(pr.missionId),fit=loadoutFor(mission.id,pr.airframeId),threat=difficultyFor(mission.id,pr.missionDifficulty);cfg={...cfg,air:AIRFRAMES[pr.airframeId].visualType,rules:0,missionId:mission.id,airframeId:pr.airframeId,level:threat.level-1,bogeys:threat.bogeys,missionLevel:threat.level,accuracy:threat.accuracy,reactionDelay:threat.reactionDelay,coordination:threat.coordination,loadout:fit.selected}}
 s=new Duel(cfg,r.ground)
 s.a.modelId=pr.airframeId
 s.b.modelId=pr.mode===MISSION?(missionById(pr.missionId).aircraft.includes('su-35')?'su-35':'f-22'):'f-22'
 startingMission=false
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
 if(a==='bomb')s.dropBomb(s.a)
 if(a==='gear')s.toggleGear(s.a)
 if(a==='nextTarget'){s.nextTarget();g.track=true;g.override=0;g.entryLook=false}
 if(a==='flare')s.flare(s.a)
 if(a==='eye'){if(!s.a.lock){s.toggle();g.track=true}else if(g.track)g.center();else {g.track=true;g.override=0}}
 if(a==='center'||a==='reset')g.center(a==='reset')
 if(a==='cam'){g.swap();pr.chase=g.chase;refresh()}
 if(a==='clean'){pr.clean=!pr.clean;refresh()}
}
for(let id of ['lock','cam','eye','pause','missile','flare','bomb','gear','nextTarget'])$(id).onclick=()=>act(id)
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
 [['Pitch / roll','Left stick','W S / A D'],['Throttle + / –','RT / LT','R / F'],['Rudder','D-pad L / R','Q / E'],['Cannon','A','Space'],['Air-to-air missile','B','M'],['Ground store','Mission button','G'],['Landing gear','Mission button','L'],['Next bogey','Mission button','N'],['Flares','LB','X'],['Lock target','X','T'],['Follow / hold view','RB','H'],['Camera','Y','C'],['Look','Right stick','Drag'],['Zoom','Hold R3 + ↑ ↓','Wheel'],['Recenter','Tap R3','V'],['Reset zoom','Double R3','Z'],['View setup','View','Tab'],['Pause','Menu','P / Esc']].map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table><p>Continuous keeps you flying after a loss and brings in new opponents. The score shows kills and losses. Pause and choose End flight to see your replay. Quick duel ends after one encounter.</p><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>'+b('Done','back',1)
 if(p==='prefs')content='<h1>Settings</h1>'+op('Sound','sound')+op('Touch controls','touch',['Auto','On','Off'])+op('Opponent','level',['Rookie','Veteran','Ace'])+op('Start locked','auto')+op('Missiles before merge','open')+op('Expert flight','expert')+op('Invert pitch','invert')+op('Target marker','mark')+op('Cannon lead cue','lead')+op('Show FPS','fps')+op('Rendering','quality',['Adaptive','Performance','High detail'])+op('Canopy rain (visual)','canopyRain')+sl('Look sensitivity','look',.4,2.4,.1)+sl('Tracking speed','follow',4,18)+sl('Head motion','motion',0,1,.05)+b('Done','back',1)
 if(p==='mission'){
  const mission=missionById(pr.missionId),aircraft=missionAircraft(),fit=loadoutFor(mission.id,pr.airframeId),threat=difficultyFor(mission.id,pr.missionDifficulty)
  content='<h1>'+mission.title+'</h1><p>'+mission.brief+'</p><label>Mission <select data-mission="mission">'+MISSIONS.map(m=>'<option value="'+m.id+'" '+(m.id===mission.id?'selected':'')+'>'+m.title+'</option>').join('')+'</select></label><label>Aircraft <select data-mission="aircraft">'+aircraft.map(a=>'<option value="'+AIRFRAME_IDS.find(id=>AIRFRAMES[id]===a)+'" '+(a===AIRFRAMES[pr.airframeId]?'selected':'')+'>'+a.name+'</option>').join('')+'</select></label><label>Threat level <select data-mission="difficulty">'+['Rookie','Veteran','Ace'].map((x,i)=>'<option '+(pr.missionDifficulty===i+1?'selected':'')+'>'+x+'</option>').join('')+'</select></label><p><strong>'+threat.bogeys+' bogeys</strong> · launch: '+mission.launch+' · recovery: '+mission.recovery+'</p><p><strong>Automatic loadout</strong><br>'+fit.selected.map(item=>(item.store?.name||item.role)+' × '+(item.count||item.rounds||1)).join('<br>')+'</p>'+b('Launch sortie','launchMission',1)+b('Back to hangar','back')
 }
 if(p==='view'){
 content='<h1>'+(g.chase?'Chase view':'Pilot view')+'</h1>'+b(g.chase?'Switch to cockpit':'Switch to chase','swap')+(g.chase?sl('Distance','distance',18,90)+sl('Height','height',0,50)+sl('Offset','offset',-9,9)+sl('Field of view','lens',40,100)+sl('Roll follow','roll',0,1,.05)+op('Return orbit','returnOrbit'):sl('Field of view','fov',55,115)+sl('Seat height','y',-10,11)+sl('Fore / aft','z',-13,13)+sl('Lean','x',-11,11)+sl('Pitch','pitch',-24,24)+sl('Yaw','yaw',-45,45)+sl('Head tilt','tilt',-25,25))+b('Save preset','save')+b('Recall preset','recall')+b('Reset view','reset')+b('Resume','resume',1)
 }
 $('card').innerHTML=content;$('card').scrollTop=0;refresh()
 $('modal').classList.toggle('view',p==='view')
 if(s&&p==='view')draw()
}
$('card').oninput=e=>{
 let t=e.target,k=t.dataset.key
 if(t.dataset.mission){let kind=t.dataset.mission;if(kind==='mission'){pr.missionId=t.value;syncMissionAircraft()}else if(kind==='aircraft'){pr.airframeId=t.value;syncMissionAircraft()}else if(kind==='difficulty')pr.missionDifficulty=t.selectedIndex+1;dialog('mission');return}
 if(!k)return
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
 else if(a==='launchMission'){startingMission=true;state='menu';fly()}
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
let binds={KeyC:'cam',KeyT:'lock',KeyH:'eye',KeyM:'missile',KeyG:'bomb',KeyL:'gear',KeyN:'nextTarget',KeyX:'flare',KeyV:'center',KeyZ:'reset',KeyP:'pause',Escape:'pause',Tab:'view',KeyU:'clean'}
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
 const actors=[s.a,...(s.bogeys||[s.b])],originalAirframes=new Set(actors.filter(p=>flightModels.hasAirframe(p.modelId)).map(p=>p.modelId))
 const originalStores=new Set((s.cfg.loadout||[]).filter(item=>item.store&&flightModels.hasStore(item.store.id)).map(item=>item.store.id))
 let v=r.render(s,g,{...pr,...profile(),originalAirframes,originalStores,originalCockpit:flightModels.hasCockpit(s.a.modelId)},innerWidth,innerHeight,q)
 flightModels.render(s,g,v,innerWidth,innerHeight)
 hud(s,g,pr,v,Math.round(fps),state==='replay'?Math.max(1,Math.round(history.at(-1)[0].time-s.time))+' S':null,touch)
 $('lock').classList.toggle('on',s.a.lock);$('lock').textContent=s.a.lock?'UNLOCK':'LOCK'
 $('eye').classList.toggle('on',s.a.lock&&g.track)
 $('missile').classList.toggle('ready',s.a.ready>=1);$('power').querySelector('i').style.height=100*s.a.power/1.15+'%'
 $('bomb').hidden=state!=='fly'||!s.cfg.missionId||!s.a.bombs
 $('gear').hidden=state!=='fly'||!s.cfg.missionId;$('gear').classList.toggle('on',!!s.a.gear);$('gear').textContent=s.a.gear?'GEAR DOWN':'GEAR'
 $('nextTarget').hidden=state!=='fly'||!s.cfg.missionId||s.missionTotal<2
}
function planeCopy(p){return {...p,p:p.p.clone(),q:p.q.clone(),v:p.v.clone()}}
function record(){
 if(s.time-lastShot<1/24-1e-6)return
 lastShot=s.time
 // The replay needs only visible rounds and effect positions. Do not retain
 // simulation objects or duplicate every invisible projectile for 20 seconds.
 let originals=[s.a,...(s.bogeys||[s.b])],copies=originals.map(planeCopy),copyMap=new Map(originals.map((plane,index)=>[plane,copies[index]])),a=copyMap.get(s.a),b=copyMap.get(s.b),bogeys=(s.bogeys||[s.b]).map(plane=>copyMap.get(plane))
 let shots=s.shots.filter(m=>m.rocket||m.tracer||m.bomb||m.groundStrike).map(m=>({rocket:m.rocket,tracer:m.tracer,bomb:m.bomb,groundStrike:m.groundStrike,storeId:m.storeId,p:m.p.clone(),v:m.v.clone(),a:copyMap.get(m.a)||b,decoy:!!m.decoy}))
 let effects=s.effects.map(({kind,life,max,size,p})=>({kind,life,max,size,p:p.clone()}))
 history.push([{...s,a,b,bogeys,shots,effects},{...g,heading:g.heading.clone()}])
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
 if(++adapt%16===0)scale=clamp(scale+(fps<44?-.085:fps>56?.04:0),r.gpu?.68:.49,Math.min(r.gpu?2:1.36,devicePixelRatio))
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
