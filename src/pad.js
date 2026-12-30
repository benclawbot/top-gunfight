import {clamp} from './sim.js'
export function dead(x,d=.12){return Math.sign(x)*Math.pow(Math.max(0,(Math.abs(x)-d)/(1-d)),1.28)}
export class Controller{
 constructor(){this.before=[];this.held=false;this.pressAt=0;this.lastTap=-1000;this.block=false}
 poll(pad,t,menu=false){
 let u={events:[]};if(!pad){this.before=[];this.held=this.block=false;this.dir='';return u}
 let b=pad.buttons.map(x=>x.pressed),tap=i=>b[i]&&!this.before[i],put=(i,s)=>{if(tap(i))u.events.push(s)}
 let [x,y,rx,ry]=pad.axes.map(n=>dead(n))
 if(menu){
 this.held=false;this.block=false
 put(0,'enter');put(1,'back');put(9,'continue');put(12,'prev');put(13,'next');put(14,'minus');put(15,'plus')
 let dir=Math.abs(y)>.45?y>0?'next':'prev':Math.abs(x)>.45?x>0?'plus':'minus':''
 if(dir&&dir!==this.dir)u.events.push(dir);this.dir=dir
 }else{
 // Standard Gamepad API layout. Rear triggers are analog throttle rate.
 u.fire=!!b[0];u.throttle=(pad.buttons[7]?.value||0)-(pad.buttons[6]?.value||0)
 u.pitch=y;u.roll=x;u.yaw=(+!!b[15])-(+!!b[14])
 put(1,'missile');put(2,'lock');put(3,'cam');put(4,'flare');put(5,'eye');put(8,'view');put(9,'pause');put(12,'bomb');put(13,'gear');put(10,'nextTarget')
 if(tap(11)){this.held=true;this.pressAt=t;this.used=false}
 if(this.held&&b[11]){
 if(Math.abs(ry)>.015){u.zoom=-ry;this.used=true}
 else if(!this.used&&t-this.pressAt>=650){u.events.push('reset');this.used=true;this.lastTap=-1e5}
 }
 if(this.held&&!b[11]){
 if(!this.used){if(t-this.pressAt>=650){u.events.push('reset');this.lastTap=-1e5}
 else if(t-this.pressAt<330){let twice=t-this.lastTap<360;u.events.push(twice?'reset':'center');this.lastTap=twice?-1e5:t}}
 this.held=false;this.block=true}
 if(!rx&&!ry)this.block=false
 if(!this.held&&!this.block){u.lookX=rx;u.lookY=ry}
 }
 this.before=b;return u
 }}
