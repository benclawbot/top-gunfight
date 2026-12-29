export class Engine{
 start(){
 if(this.ctx){this.ctx.resume().catch(()=>{});return}
 let a=this.ctx=new AudioContext(),master=this.out=a.createGain();master.gain.value=0;master.connect(a.destination)
 let buf=this.buf=a.createBuffer(1,a.sampleRate*3,a.sampleRate),d=buf.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 this.nodes=[]
 for(let i=0;i<5;i++){
 let g=a.createGain(),f=a.createBiquadFilter(),o=i>1?a.createOscillator():a.createBufferSource()
 g.gain.value=0;f.type='lowpass';f.frequency.value=180
 if(i<2){o.buffer=buf;o.loop=true}else{o.type=i===2?'triangle':'sine'}
 o.connect(f);f.connect(g);g.connect(master);o.start();this.nodes.push({f,g,o})}
 }
 event(tag,far){
 if(!this.ctx)return
 let a=this.ctx,t=a.currentTime,g=a.createGain(),params={lock:[780,.09,.13],ready:[1210,.22,.11],warn:[945,.14,.23],hit:[110,.45,.8],gun:[350,.09,1.3],boom:[210,1.8,1.6],launch:[730,.87,.79],flare:[1800,.25,.44]}[tag]
 if(!params)return
 let [freq,d,level]=params,sound
 if(['ready','lock','warn'].includes(tag)){sound=a.createOscillator();sound.frequency.value=freq;sound.connect(g)}
 else{sound=a.createBufferSource();sound.buffer=this.buf;let f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(70,t+d);sound.connect(f);f.connect(g)}
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(level*(far?.35:1),t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(this.out);sound.start(t);sound.stop(t+d+.02)}
 run(s,chase,on){
 if(!this.ctx)return
 let t=this.ctx.currentTime;this.out.gain.setTargetAtTime(on?.54:0,t,.045)
 if(!on)return
 let p=s.a.rpm,v=s.a.speed/265
 this.nodes.forEach(({f,g,o},i)=>{
 f.frequency.setTargetAtTime([100+p*(chase?475:216),450+1650*v,230,2200,2400][i],t,.22)
 g.gain.setTargetAtTime([.49+p*.41,v*.096,.049+p*.038,.017,.01][i],t,.15)
 if(i>=2)o.frequency.setTargetAtTime([0,0,45+49*p,361+446*p,378+450*p][i],t,.18)})
 if(s.shots.some(m=>m.a!==s.a&&m.rocket&&!m.groundStrike&&!m.decoy)&&(!this.warn||t>this.warn)){this.event('warn');this.warn=t+.46}
 }}
