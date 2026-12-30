import {FlightVoice} from './flight-voice.js'
import {createSceneryGate,beginVisualFence} from './scenery-readiness.js'
import {flightPrefs,CONTINUOUS,FREE,MISSION,SWISS_FREE,Duel,vec,clamp,sat,rad,qrot} from './sim.js'
import {makeView,Gaze} from './view.js'
import {makeSwitzerlandView} from './switzerland-view.js'
import {Controller} from './pad.js'
import {Engine} from './audio.js'
import {instruments} from './hud.js'
import {AIRFRAMES,MISSIONS,availableAircraft,missionById,loadoutFor,difficultyFor} from './missions.js'
import {AircraftPreview} from './preview.js'
import {flightConfig} from './setup.js'
import {SWISS_AIRFIELDS} from './switzerland.js'
import {FlightModels} from './flight-models.js'
const $=i=>document.getElementById(i), hud=instruments($('hud')),pad=new Controller(),audio=new Engine(),voice=new FlightVoice()
const defaults={air:1,fieldId:'payerne',airframeId:'fa-18f',missionId:'deck-shield',missionDifficulty:1,mode:CONTINUOUS,entry:0,rules:0,level:1,auto:false,open:false,expert:false,sound:true,voice:true,chase:false,clean:false,touch:'Auto',look:1,follow:10,mark:true,lead:true,invert:false,returnOrbit:false,fps:false,motion:.65,quality:0,canopyRain:false,profiles:{}}
const camera={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:82,distance:37,height:8,offset:0,lens:62,roll:.72}
let saved={};try{saved=JSON.parse(localStorage.topGunfight||'{}')}catch{}
let pr={...defaults,...flightPrefs(saved)}
const profile=()=>{let high=s?.cfg.entry===2
 let id=pr.airframeId+'_'+(innerWidth<innerHeight?'v':'h')+(high?'_high':'')
 const legacy=pr.air+id.slice(pr.airframeId.length)
 return pr.profiles[id]??(pr.profiles[id]={...camera,...(high?{height:42,distance:82,roll:.1,lens:76}:{}),...pr.profiles[legacy]})}
function save(){try{localStorage.topGunfight=JSON.stringify(pr)}catch{}}
let state='menu',page='',s,g,r,swiss,swissLoading,prev,loaded=false,touch=false,fps=60,scale=1,acc=0,history=[],idx=0,round=1,scores=[0,0],replayClock=0,lastShot=0,backTo='',preview=false,waiting=false,startingMission=false
let initializationFailed=false
let keys={},left={},right={},drag=null,fire=false,focus=null,now=()=>performance.now()
let sceneryGate=null,sceneryFence=null,lastPreparationPaint=-Infinity
function fullscreen(){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{})}
const AIRFRAME_IDS=Object.keys(AIRFRAMES)
const items={air:AIRFRAME_IDS.map(id=>AIRFRAMES[id].name),mode:['Quick duel','Three rounds','Free flight','Continuous','Missions','Swiss Free Flight'],rules:['Guns + missiles','Guns only'],entry:['Coastal merge','Hotel pass','Above clouds','Pursuit']}
const aircraftPreview=new AircraftPreview($('modelPreview'))
const flightModels=new FlightModels($('world'))
function missionAircraft(){return availableAircraft(missionById(pr.missionId))}
function syncMissionAircraft(){
 if(!AIRFRAME_IDS.includes(pr.airframeId))pr.airframeId='fa-18f'
 if(!Object.hasOwn(SWISS_AIRFIELDS,pr.fieldId))pr.fieldId='payerne'
 pr.missionId=missionById(pr.missionId).id
 if(pr.mode===MISSION&&!missionById(pr.missionId).aircraft.includes(pr.airframeId))pr.airframeId=missionById(pr.missionId).aircraft[0]
 pr.air=AIRFRAMES[pr.airframeId].visualType
}
const designations={
 'fa-18f':['F/A-18F','Super Hornet'], 'f-22':['F-22','Raptor'], 'f-15':['F-15','Eagle'],
 'su-57':['Su-57','Sukhoi'], 'su-35':['Su-35','Sukhoi'], 'su-35s':['Su-35S','Flanker-E'],
 'rafale-c':['Rafale C','Dassault'], 'mirage-2000d':['Mirage','2000D']
}
aircraftPreview.onStatus=text=>$('modelStatus').textContent=text
function updateModelPreview(){
 const id=pr.airframeId,aircraft=AIRFRAMES[id]
 const [designation,callsign]=designations[id]
 $('designation').textContent=designation
 $('callsign').textContent=callsign
 $('role').textContent=aircraft.role.replaceAll('-',' ')
 $('specs').textContent='Mach '+aircraft.maxMach+'   /   '+(aircraft.carrier?'Carrier capable':'Land based')
 $('air').setAttribute('aria-label','Change aircraft, '+aircraft.name)
 if(state==='menu'||state==='modal'&&backTo==='menu'){
  aircraftPreview.show(aircraft.asset)
 }else aircraftPreview.hide()
}
function refresh(){
 syncMissionAircraft()
 $('air').querySelector('span').textContent=AIRFRAMES[pr.airframeId]?.name||items.air[pr.air]
 $('mode').querySelector('span').textContent=items.mode[pr.mode]||items.mode[3]
 const missionMode=pr.mode===MISSION
 $('rules').querySelector('small').textContent=missionMode?'THREAT LEVEL':'LOADOUT'
 $('rules').querySelector('span').textContent=missionMode?levels[pr.missionDifficulty-1]:items.rules[pr.rules]
 $('entry').querySelector('small').textContent='START'
 if(pr.mode===MISSION){$('entry').querySelector('small').textContent='SORTIE';$('entry').querySelector('span').textContent=missionById(pr.missionId).title}
 else if(pr.mode===SWISS_FREE){$('entry').querySelector('small').textContent='START ABOVE';$('entry').querySelector('span').textContent=SWISS_AIRFIELDS[pr.fieldId].name}
 else{$('entry').querySelector('small').textContent='START';$('entry').querySelector('span').textContent=items.entry[pr.entry]}
 $('sound').querySelector('span').textContent='Sound '+(pr.sound?'on':'off')
 $('sound').setAttribute('aria-pressed',String(pr.sound))
 for(const id of ['sound','prefs','manual'])$(id).setAttribute('aria-label',$(id).querySelector('span').textContent)
 $('load').classList.toggle('ready',loaded&&!waiting)
 $('load').textContent=initializationFailed?'Flight unavailable · reload':waiting?'Loading…':loaded?'READY':'Preparing flight…'
 touch=pr.touch==='On'||pr.touch==='Auto'&&(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0)
 $('streamStrip').hidden=state!=='fly'||!s?.preparing
 $('touch').hidden=!touch||state!=='fly'||pr.clean||!!s?.preparing
 $('bar').hidden=(state!=='fly'||pr.clean)&&state!=='replay';$('bar').classList.toggle('replaying',state==='replay')
 $('flare').hidden=$('missile').hidden=!!(s?.cfg.rules??pr.rules)
 $('bomb').hidden=state!=='fly'||!s?.cfg.missionId||!s.a.bombs
 $('gear').hidden=state!=='fly'||!s?.cfg.missionId
 $('gear').classList.toggle('on',!!s?.a.gear)
 $('nextTarget').hidden=state!=='fly'||!s?.cfg.missionId||(s?.missionTotal||0)<2
 $('menu').inert=state!=='menu'
 const warming=state==='fly'&&!!s?.preparing
 $('menu').inert=warming
 $('menu').classList.toggle('warming',warming)
 $('menu').hidden=!warming&&state!=='menu'&&!(state==='modal'&&backTo==='menu')
 $('modal').hidden=!['modal','end'].includes(state)
 $('world').hidden=$('hud').hidden=!$('menu').hidden
 const chrome=$('flightChrome'),quiet=pr.clean||!['fly','replay'].includes(state)
 chrome.hidden=!s||!$('menu').hidden||state==='end'||!!s?.preparing
 chrome.classList.toggle('quiet',quiet)
 document.body.classList.toggle('flight-touch',!$('touch').hidden)

 const swissActive=!!s?.cfg?.switzerland&&state!=='menu'&&state!=='end'
 if(r?.canvas)r.canvas.hidden=swissActive
 if(swiss){if(swissActive)swiss.activate();else swiss.deactivate()}
 if(flightModels.renderer?.domElement)flightModels.renderer.domElement.hidden=swissActive||!s
 if(g)$('cam').textContent=g.chase?'PILOT':'CHASE'
 updateModelPreview()
 save()
}
const levels=['Rookie','Veteran','Ace']
const operation={'air-defense':'Air defense',escort:'Escort','stand-off-strike':'Stand-off','precision-strike':'Precision'}
let picker=null
function choose(key){
 const mission=pr.mode===MISSION, swissFree=pr.mode===SWISS_FREE
 const field=key==='air'?'airframeId':key==='entry'?(mission?'missionId':swissFree?'fieldId':'entry'):key==='rules'&&mission?'missionDifficulty':key
 let rows
 if(field==='airframeId')rows=(mission?missionById(pr.missionId).aircraft:AIRFRAME_IDS).map(id=>[id,AIRFRAMES[id].name])
 else if(field==='missionId')rows=MISSIONS.map(m=>[m.id,m.title,m.switzerland?'Switzerland':'Island and carrier'])
 else if(field==='fieldId')rows=Object.entries(SWISS_AIRFIELDS).map(([id,f])=>[id,f.name+' · '+f.id]).sort((a,b)=>a[1].localeCompare(b[1]))
 else if(field==='missionDifficulty')rows=levels.map((v,i)=>[i+1,v])
 else rows=items[field].map((v,i)=>[i,v])
 picker={key,field,rows}
 dialog('choose')
 focus=$('card').querySelector('[aria-pressed="true"]')
 focus?.focus({preventScroll:true});focus?.scrollIntoView({block:'nearest'})
}
for(const k of Object.keys(items)){
 $(k).setAttribute('aria-haspopup','dialog')
 $(k).onclick=()=>choose(k)
}
$('sound').onclick=()=>{pr.sound=!pr.sound;refresh()}
function clear(){keys={};left={};right={};drag=null;fire=false;for(let i of ['left','right'])$(i).querySelector('i').style.transform='';$('gun').classList.remove('down')}
function fly(reset=true){
 if(initializationFailed){$('error').hidden=false;return}
 if(pr.mode===MISSION&&!startingMission){if(state==='end')home();dialog('mission');return}
 fullscreen()
 if(pr.sound)try{audio.start()}catch{}
 if(!loaded){waiting=true;refresh();return}
 const mission=pr.mode===MISSION?missionById(pr.missionId):null,isSwiss=pr.mode===SWISS_FREE||!!mission?.switzerland
 if(isSwiss&&!swiss){
  waiting=true;refresh()
  if(!swissLoading)swissLoading=Promise.resolve().then(()=>makeSwitzerlandView($('world'),aircraftPreview,r)).then(view=>{
   swiss=view;swissLoading=null;waiting=false;fly(reset)
  }).catch(error=>{
   swissLoading=null;waiting=false;startingMission=false;$('load').textContent=error?.message==='WebGL 2 is unavailable'?'Swiss flight needs WebGL 2':'Swiss terrain unavailable';console.error('Could not initialize Swiss terrain',error)
  })
  return
 }
 waiting=false
 if(reset){scores=[0,0];round=1}
 history=[];lastShot=-1;acc=0;g=new Gaze();g.chase=pr.chase
 const cfg=flightConfig(pr,round)
 s=new Duel(cfg,(isSwiss?swiss:r).ground)
 startingMission=false
 if(isSwiss){
  s.preparing=true
  sceneryFence?.dispose();sceneryFence=null
  sceneryGate=createSceneryGate();sceneryGate.reset(now());swiss.resetPreparation()
  lastPreparationPaint=-Infinity
  $('retryTiles').hidden=true
  $('sceneryProgress').value=0
  $('sceneryStatus').textContent='Preparing initial scenery…'
  for(const actor of [s.a,...s.bogeys])flightModels.ensureAirframe(actor.modelId)
 }
 if(s.cfg.entry===2)g.chase=true
 if(s.cfg.entry===1&&!pr.auto&&!g.chase){
  g.yaw=.41;g.pitch=.48;g.heading=qrot(g.pitch,-g.yaw,0)
  g.override=.35;g.zy=g.yaw;g.zp=g.pitch;g.entryLook=true
 }
 state='fly';page='';focus=null;clear();refresh();prev=now();document.activeElement?.blur();draw();if(!isSwiss)voice.say('ready',pr.sound&&pr.voice)
}
$('fly').onclick=()=>fly()
function enterSwissFlight(){
 if(!s?.preparing)return
 s.preparing=false
 voice.say('ready',pr.sound&&pr.voice)
 sceneryFence?.dispose();sceneryFence=null;sceneryGate=null
 $('streamStrip').hidden=true
 clear();refresh()
 if(s.runway)s.tip('LAUNCH   /   '+s.mission.title.toUpperCase(),2.4)
 prev=now()
}
$('skipTiles').onclick=()=>home()
$('retryTiles').onclick=()=>{
 if(!s?.preparing)return
 sceneryFence?.dispose();sceneryFence=null
 swiss.retryVisuals();sceneryGate.reset(now());lastPreparationPaint=-Infinity
 $('retryTiles').hidden=true;$('sceneryStatus').textContent='Retrying scenery…'
}
function act(a){
 if(state==='replay'){if(a==='pause'){s=os;g=og;draw();finish(false)}else if(a==='cam'){g.swap();$('cam').textContent=g.chase?'PILOT':'CHASE'}return}
 if(state!=='fly')return
 if(a==='pause'){dialog('pause');return}
 if(a==='view'){dialog('view');return}
 if(s.preparing)return
 if(a==='lock'||a==='center'||a==='reset'||a==='eye')g.entryLook=false
 if(a==='lock'){s.toggle();g.track=true;g.override=0;if(!s.a.lock)g.center(false,g.chase)}
 if(a==='missile')s.launch(s.a)
 if(a==='bomb'&&s.mission)s.dropBomb(s.a)
 if(a==='gear'&&s.mission)s.toggleGear(s.a)
 if(a==='nextTarget'&&s.mission){s.nextTarget();g.track=true;g.override=0;g.entryLook=false}
 if(a==='flare')s.flare(s.a)
 if(a==='eye'){if(!s.a.lock){s.toggle();g.track=true}else if(g.track)g.center(false,g.chase);else {g.track=true;g.override=0}}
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
function home(){voice.stop();sceneryFence?.dispose();sceneryFence=null;sceneryGate=null;state='menu';page='';startingMission=false;focus=null;s=null;g=null;history=[];og=os=null;pr.clean=false;clear();refresh()}
function finish(add=true){
 if(add)voice.say('complete',pr.sound&&pr.voice)
 if(add&&pr.mode===1&&s.outcome!=='Draw')scores[s.outcome==='Victory'?0:1]++
 state='end';page='end';clear();$('modal').classList.remove('view','picker')
 let series=pr.mode===1
 $('card').dataset.page='end';$('card').innerHTML='<h1>'+s.outcome+'</h1><p>'+(s.cause||'Time limit')+' · '+Math.floor(s.time)+' seconds · '+s.hits+' hits'+(series?'<br>Round '+round+' of 3 &nbsp; '+scores.join(' – '):'')+'</p>'+button(series&&round<3?'Next round':'Fly again','again',1)+(history.length?button('Replay last '+Math.min(20,Math.ceil(s.time))+' seconds','replay'):'')+button('Flight setup','home')
 refresh();focus=null
}
function dialog(p){
 if(p==='pause')voice.stop()
 if(state!=='modal')backTo=state
 state='modal';page=p;clear();focus=null
 const op=option,sl=slider,b=button
 let content=''
 if(p==='choose'){
  const {key,rows,field}=picker
  const title=field==='fieldId'?'airfield':$(key).querySelector('small').textContent.toLowerCase()
  content='<h1>Choose '+title+'</h1>'
  rows.forEach(([id,title,group],i)=>{
   if(group&&rows[i-1]?.[2]!==group)content+='<h2>'+group+'</h2>'
   const detail=field==='missionId'?operation[missionById(id).role]:field==='airframeId'?AIRFRAMES[id].role.replaceAll('-',' '):null
   content+='<button data-choice="'+i+'" aria-pressed="'+(pr[field]===id)+'">'+title+(detail?'<small>'+detail+'</small>':'')+'</button>'
  })
  content+=b('Cancel','back')
 }
 if(p==='pause')content='<h1>Paused</h1><p>'+AIRFRAMES[s.a.modelId].name+' · '+items.mode[pr.mode]+'</p>'+b('Resume','resume',1)+b('Adjust view','view')+b('Controls','help')+b('Settings','prefs')+b('Restart flight','restart')+(s.continuous?b('End flight','endflight'):'')+b('Flight setup','home')
 if(p==='help')content='<h1>Flight controls</h1><table><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>'+
 [['Pitch / roll','Left stick','W S / A D'],['Throttle + / –','RT / LT','R / F'],['Rudder','D-pad L / R','Q / E'],['Cannon','A','Space'],['Air-to-air missile','B','M'],['Ground store','D-pad up','G'],['Landing gear','D-pad down','L'],['Next bogey','L3','N'],['Flares','LB','X'],['Lock target','X','T'],['Follow / hold view','RB','H'],['Camera','Y','C'],['Look','Right stick','Drag'],['Zoom','Hold R3 + ↑ ↓','Wheel'],['Recenter','Tap R3','V'],['Reset view + zoom','Hold R3 (650 ms) / double R3','Z'],['View setup','View','Tab'],['Pause','Menu','P / Esc']].map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table><p>Continuous keeps you flying after a loss and brings in new opponents. The score shows kills and losses. Pause and choose End flight to see your replay. Quick duel ends after one encounter.</p><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>'+b('Done','back',1)
 if(p==='prefs')content='<h1>Settings</h1>'+op('Sound','sound')+op('Voice announcements','voice')+op('Touch controls','touch',['Auto','On','Off'])+op('Opponent','level',['Rookie','Veteran','Ace'])+op('Start locked','auto')+op('Missiles before merge','open')+op('Expert flight','expert')+op('Invert pitch','invert')+op('Target marker','mark')+op('Cannon lead cue','lead')+op('Show FPS','fps')+op('Rendering','quality',['Adaptive','Performance','High detail'])+op('Canopy rain (visual)','canopyRain')+sl('Look sensitivity','look',.4,2.4,.1)+sl('Tracking speed','follow',4,18)+sl('Head motion','motion',0,1,.05)+b('Done','back',1)
 if(p==='mission'){
  const mission=missionById(pr.missionId),aircraft=missionAircraft(),fit=loadoutFor(mission.id,pr.airframeId),threat=difficultyFor(mission.id,pr.missionDifficulty)
  const core=MISSIONS.filter(m=>!m.switzerland),swissOps=MISSIONS.filter(m=>m.switzerland),runway=mission.switzerland?mission.airfield.name+' · RWY '+mission.runway:null
  const base=runway||(mission.launch==='carrier'?'USS Enterprise':'Island airfield')
  const stations=fit.selected.map(item=>'<li><span>'+(item.store?.name||item.role)+'</span><b>× '+(item.count||item.rounds||1)+'</b></li>').join('')
  content='<div class="operation">'+(mission.switzerland?'Switzerland':'Island and carrier')+' &nbsp; / &nbsp; '+operation[mission.role]+'</div><h1>'+mission.title+'</h1><p>'+mission.brief+'</p><label>Mission <select data-mission="mission"><optgroup label="Top Gunfight sorties">'+core.map(m=>'<option value="'+m.id+'" '+(m.id===mission.id?'selected':'')+'>'+m.title+'</option>').join('')+'</optgroup><optgroup label="Switzerland operations">'+swissOps.map(m=>'<option value="'+m.id+'" '+(m.id===mission.id?'selected':'')+'>'+m.title+'</option>').join('')+'</optgroup></select></label><label>Aircraft <select data-mission="aircraft">'+aircraft.map(a=>'<option value="'+AIRFRAME_IDS.find(id=>AIRFRAMES[id]===a)+'" '+(a===AIRFRAMES[pr.airframeId]?'selected':'')+'>'+a.name+'</option>').join('')+'</select></label><label>Threat level <select data-mission="difficulty">'+['Rookie','Veteran','Ace'].map((x,i)=>'<option '+(pr.missionDifficulty===i+1?'selected':'')+'>'+x+'</option>').join('')+'</select></label><div class="base"><span>Launch &amp; recovery<b>'+base+'</b></span><span>Hostiles<b>'+threat.bogeys+'</b></span></div><h2>Automatic loadout</h2><ul class="stores">'+stations+'</ul>'+b('Launch sortie','launchMission',1)+b('Back to hangar','back')
 }
 if(p==='view'){
 content='<h1>'+(g.chase?'Chase view':'Pilot view')+'</h1>'+b(g.chase?'Switch to cockpit':'Switch to chase','swap')+(g.chase?sl('Distance','distance',18,90)+sl('Height','height',0,50)+sl('Offset','offset',-9,9)+sl('Field of view','lens',40,100)+sl('Roll follow','roll',0,1,.05):sl('Field of view','fov',55,115)+sl('Seat height','y',-10,11)+sl('Fore / aft','z',-13,13)+sl('Lean','x',-11,11)+sl('Pitch','pitch',-24,24)+sl('Yaw','yaw',-45,45)+sl('Head tilt','tilt',-25,25))+b('Save preset','save')+b('Recall preset','recall')+b('Reset view','reset')+b('Resume','resume',1)
 }
 $('card').dataset.page=p; $('card').innerHTML=content;$('card').scrollTop=0;refresh()
 $('modal').classList.toggle('view',p==='view')
 $('modal').classList.toggle('picker',p==='choose')
 if(s&&p==='view')draw()
}
$('card').oninput=e=>{
 let t=e.target,k=t.dataset.key
 if(t.dataset.mission){let kind=t.dataset.mission;if(kind==='mission'){pr.missionId=t.value;syncMissionAircraft()}else if(kind==='aircraft'){pr.airframeId=t.value;syncMissionAircraft()}else if(kind==='difficulty')pr.missionDifficulty=t.selectedIndex+1;dialog('mission');focus=$('card').querySelector('[data-mission='+kind+']');focus?.focus();return}
 if(!k)return
 let v=t.type==='checkbox'?t.checked:t.type==='select-one'?k==='touch'?t.value:t.selectedIndex:+t.value
 if(k in camera)profile()[k]=v;else pr[k]=v
 if(t.type==='range')t.previousElementSibling.textContent=v
 if(k==='sound'&&pr.sound)try{audio.start()}catch{}
 if((k==='sound'||k==='voice')&&(!pr.sound||!pr.voice))voice.stop()
 if(s){if(!s.mission)s.cfg.level=pr.level;s.cfg.expert=pr.expert;draw()}save()
}
function back(){
 if(page==='choose'){const key=picker.key;picker=null;resume();focus=$(key);focus.focus();return}
 if(state==='end')home();else if(backTo==='fly'&&page!=='pause')dialog('pause');else resume()}
$('card').onclick=e=>{
 const choice=e.target.closest('[data-choice]')
 if(page==='choose'&&choice){
  pr[picker.field]=picker.rows[Number(choice.dataset.choice)][0];syncMissionAircraft();back();return
 }
 let a=e.target.dataset.do;if(!a)return
 if(a==='back')back()
 else if(a==='launchMission'){startingMission=true;state='menu';fly()}
 else if(a==='resume')resume()
 else if(a==='home')home()
 else if(a==='restart'){startingMission=pr.mode===MISSION;fly()}
 else if(a==='endflight'){
  s.outcome='Flight complete'
  s.cause=pr.mode===FREE?'Free flight':pr.mode===SWISS_FREE?'Switzerland free flight':s.wins+' kills · '+s.losses+' losses'
  os=s;og=g;finish(false)
 }
 else if(a==='again'){if(pr.mode===1&&round<3){round++;fly(false)}else fly()}
 else if(a==='swap'){g.swap();pr.chase=g.chase;dialog('view')}
 else if(['reset','save','recall'].includes(a)){
 let key='saved'+pr.airframeId+g.chase+(innerWidth<innerHeight?'v':'h')
 if(a==='save'){pr[key]={...profile()};e.target.textContent='Preset saved';save()}
 else{Object.assign(profile(),a==='reset'?camera:pr[key]||pr['saved'+pr.air+g.chase+(innerWidth<innerHeight?'v':'h')]||camera);g.center(true);dialog('view')}}
 else if(a==='replay'){state='replay';replayClock=0;idx=0;refresh();$('bar').hidden=false;$('bar').classList.add('replaying')}
 else dialog(a)
}
function navigate(action){
 let list=Array.from(document.querySelectorAll((state==='menu'?'#hangar':'#card')+' :is(button,input,select)')).filter(el=>!el.disabled)
 if(action==='back'){if(state!=='menu')back();return}
 if(action==='continue'){if(page==='choose'){back();return}if(state==='menu')fly();else if(state==='modal')resume();return}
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
 if(state==='menu'||state==='modal'||state==='end'){
 if(page==='choose'&&['ArrowUp','ArrowDown'].includes(e.code)){e.preventDefault();focus=document.activeElement;navigate(e.code==='ArrowUp'?'prev':'next');return}
 if(e.code==='Escape'&&state!=='menu')back();return}
 if(s?.preparing){if(e.code==='Tab'||(e.target?.closest?.('#streamStrip button')&&['Enter','Space'].includes(e.code)))return;e.preventDefault();if(e.code==='Escape')home();return}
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
 else if(now()-t>=650&&!mode)act('reset')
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
function leave(){clear();if(state==='fly'&&!s?.preparing)dialog('pause')}
addEventListener('blur',leave);document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()})
addEventListener('resize',()=>{refresh();if(s)draw()})
function draw(forcePreparationPaint=false){
 if(!r||!s)return
 const view=s.cfg?.switzerland?swiss:r
 if(!view)return
 let q=pr.quality===1?.59:pr.quality===2?1.27:scale
 if(!view.gpu&&!pr.quality)q=Math.min(q,Math.sqrt(525000/(innerWidth*innerHeight)))
 const actors=[s.a,...(s.bogeys||[s.b]),...(s.escort?[s.escort]:[])],originalAirframes=new Set(actors.filter(p=>flightModels.hasAirframe(p.modelId)).map(p=>p.modelId))
 const originalStores=new Set((s.cfg.loadout||[]).filter(item=>item.store&&flightModels.hasStore(item.store.id)).map(item=>item.store.id))
 let v=view.render(s,g,{...pr,...profile(),originalAirframes,originalStores,originalCockpit:false},innerWidth,innerHeight,q)
 if(s.preparing){
  // Render the actual selected scene/model behind the existing hangar,
  // amortizing shader/texture upload instead of exposing the first draw.
  if(view.terrainReady&&(forcePreparationPaint||lastPreparationPaint===-Infinity)){
   const submitted=view.renderer?.info?.render?.frame
   flightModels.render(s,g,v,innerWidth,innerHeight)
   if(view.renderer?.info?.render?.frame===submitted)view.renderer.render(v.scene,v.camera)
   view.notePreparationDraw();lastPreparationPaint=now()
  }
  return
 }
 flightModels.render(s,g,v,innerWidth,innerHeight)
 hud(s,g,pr,v,Math.round(fps),state==='replay'?Math.max(1,Math.round(history.at(-1)[0].time-s.time))+' S':null,touch)
 $('lock').classList.toggle('on',s.a.lock);$('lock').textContent=s.a.lock?'UNLOCK':'LOCK'
 $('eye').classList.toggle('on',s.a.lock&&g.track)
 $('missile').classList.toggle('ready',s.a.ready>=1);$('power').querySelector('i').style.height=100*s.a.power/1.15+'%'
 $('bomb').hidden=state!=='fly'||!s.cfg.missionId||!s.a.bombs||s.phase==='recovery'
 $('bomb').textContent=s.a.groundWeaponRole==='stand-off'?'AGM':'BOMB'
 $('gear').hidden=state!=='fly'||!s.cfg.missionId;$('gear').classList.toggle('on',!!s.a.gear);$('gear').textContent=s.a.gear?'GEAR DOWN':'GEAR'
 $('nextTarget').hidden=state!=='fly'||!s.cfg.missionId||s.missionRemaining<2
}
function planeCopy(p){return {...p,stores:{...p.stores},p:p.p.clone(),q:p.q.clone(),v:p.v.clone()}}
function record(){
 if(s.time-lastShot<1/24-1e-6)return
 lastShot=s.time
 // The replay needs only visible rounds and effect positions. Do not retain
 // simulation objects or duplicate every invisible projectile for 20 seconds.
 let originals=[s.a,...(s.bogeys||[s.b])],copies=originals.map(planeCopy),copyMap=new Map(originals.map((plane,index)=>[plane,copies[index]])),a=copyMap.get(s.a),b=copyMap.get(s.b),bogeys=(s.bogeys||[s.b]).map(plane=>copyMap.get(plane))
 let shots=s.shots.filter(m=>m.rocket||m.tracer||m.bomb||m.groundStrike).map(m=>({rocket:m.rocket,tracer:m.tracer,bomb:m.bomb,groundStrike:m.groundStrike,storeId:m.storeId,p:m.p.clone(),v:m.v.clone(),a:copyMap.get(m.a)||b,decoy:!!m.decoy}))
 let effects=s.effects.map(({kind,life,max,size,p})=>({kind,life,max,size,p:p.clone()}))
 history.push([{...s,a,b,bogeys,shots,effects,escort:s.escort?planeCopy(s.escort):null,objective:s.objective?{...s.objective,p:s.objective.p.clone()}:null},{...g,heading:g.heading.clone()}])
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
 if(state==='fly'&&s?.preparing){
   // No clock/input bypass while visual scenery is still assembling.
   draw()
   const sample=swiss.preparationStatus(t)
   const gate=sceneryGate.update(t,{...sample,covered:sample.covered&&sample.localGround&&(!s.runway||s.runwayReady)})
   const stage=s.runway&&!s.runwayReady?'Locating runway surface…':!sample.covered||!sample.terrainSettled?'Preparing terrain and aerial imagery…':
     !sample.detailsSettled?'Preparing visible buildings and vegetation…':
     !sample.cockpitSettled?'Preparing cockpit artwork…':!sample.photosSettled?'Finishing nearby photography…':'Preparing the final graphics frame…'
   const count=[sample.covered&&sample.terrainSettled,sample.detailsSettled,sample.photosSettled].filter(Boolean).length
   $('sceneryProgress').value=gate.settled?3:Math.min(2,count)
   const failures=sample.detailFailures?.buildings||sample.detailFailures?.vegetation
   const delayed=!gate.settled&&(gate.timedOut||gate.elapsed>=18000)
   const note=gate.settled?'Finishing graphics…':delayed?
    (s.runway&&!s.runwayReady?'Waiting for the runway surface.':!sample.covered||!sample.localGround?'Waiting for terrain at the start point.':'Waiting for the first rendered frame.'):
    failures&&sample.covered?'Decorative scenery failed to load. Preparing the available terrain…':stage
   if($('sceneryStatus').textContent!==note)$('sceneryStatus').textContent=note
   $('retryTiles').hidden=!delayed
   if(!gate.settled){sceneryFence?.dispose();sceneryFence=null;return}
   if(!sceneryFence){
    try{draw(true);sceneryFence=beginVisualFence(swiss.renderer)}catch{sceneryGate.reset(t);$('sceneryStatus').textContent='Graphics frame not ready. Retrying…'}
    return
   }
   try{if(sceneryFence.poll()){enterSwissFlight()}}catch{
    sceneryFence.dispose();sceneryFence=null;sceneryGate.reset(t)
    $('sceneryStatus').textContent='Graphics frame not ready. Retrying…'
   }
   return
 }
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
   g.center(!g.chase,g.chase);g.yaw=g.pitch=0;g.track=true;g.entryLook=false;g.wasLocked=false
 }
 if(g.entryLook){
 if(s.a.lock||g.chase||u.lookX||u.lookY||u.zoom||u.roll||u.pitch||u.fire){g.entryLook=false;if(!s.a.lock&&!u.lookX&&!u.lookY)g.center(false,g.chase)}
 else if(s.time>.37){let k=sat(1-(s.time-.37)/1.16);k=k*k*(3-2*k);g.zy=.41*k;g.zp=.48*k;if(!k)g.entryLook=false}}
 g.step(s,u,pr,dt)
 for(let [tag,far] of s.events)if(pr.sound)audio.event(tag,far)
 s.events.length=0
 record();draw()
 fps=fps*.94+.06/Math.max(.004,delta)
 if(++adapt%16===0){
  const activeView=s.cfg?.switzerland?swiss:r
  const hasGpu=!!activeView?.gpu
  scale=clamp(scale+(fps<44?-.085:fps>56?.04:0),hasGpu?0.68:0.49,Math.min(hasGpu?2:1.36,devicePixelRatio))
 }
 if(s.outcome){os=s;og=g;finish()}
 }else if(state==='replay'){
 replayClock+=dt
 while(idx<history.length&&history[idx][0].time-history[0][0].time<replayClock-.03)idx++
 if(idx>=history.length){s=os;g=og;draw();finish(false)}
 else{let z=history[idx];s=z[0];let chase=g.chase;g=Object.assign(new Gaze(),z[1]);g.chase=chase;draw()}}
 audio.run(s,g?.chase,state==='fly'&&pr.sound)
}
refresh();requestAnimationFrame(loop)
makeView($('world')).then(view=>{
 r=view;loaded=true;refresh();if(waiting)fly()
}).catch(error=>{
 initializationFailed=true
 waiting=false
 startingMission=false
 $('load').classList.remove('ready')
 $('load').textContent='Flight unavailable · reload'
 $('error').querySelector('span').textContent='The flight engine could not initialize. Reload the page to try again.'
 $('error').hidden=false
 console.error('Flight engine initialization failed',error)
})
