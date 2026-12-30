// Optional game narration, using device-local English voices only. No
// external speech service or dynamic text is transmitted from the game.
const lines={ready:'Flight ready. You have control.',complete:'Flight complete.',welcome:'Welcome back to the hangar.'}
export function chooseVoice(voices=[]){
 const local=voices.filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang||''))
 return local.sort((a,b)=>quality(b)-quality(a))[0]||null
}
function quality(v){return +/natural|premium|enhanced|neural/i.test(v.name||'')*3 + +(v.default===true)}
export class FlightVoice{
 constructor(synth=globalThis.speechSynthesis,Utterance=globalThis.SpeechSynthesisUtterance){this.synth=synth;this.Utterance=Utterance;this.last='';this.at=-Infinity;try{this.synth?.getVoices()}catch{}}
 say(key,enabled=true,time=performance.now()){
  if(!enabled||!lines[key]||!this.synth||!this.Utterance||key===this.last&&time-this.at<4000)return false
  try{const v=chooseVoice(this.synth.getVoices());if(!v)return false;const line=new this.Utterance(lines[key]);line.voice=v;line.lang=v.lang;line.rate=.96;line.pitch=.98;line.volume=.68;this.synth.cancel();this.synth.speak(line);this.last=key;this.at=time;return true}catch{return false}
 }
 stop(){try{this.synth?.cancel()}catch{};this.last=''}
}
