// Screen-space flight information is independent of model glass UVs, camera and map.
// Write only changed strings; the layout is computed by CSS, never by the frame loop.
export function makeFlightReadout(doc){
  const ids=['hudSpeed','hudAlt','hudPower','hudHeading','hudLoad','hudState','hudZoom','hudPerformance','sessionText']
  const el=Object.fromEntries(ids.map(id=>[id,doc.getElementById(id)])),last={}
  function write(id,value,optional=false){
    if(!el[id]||last[id]===value)return
    last[id]=value; el[id].textContent=value
    if(optional)el[id].hidden=!value
  }
  return ({speed,alt,power,heading,load,session,perf,zoom,state})=>{
    write('hudSpeed',String(speed)); write('hudAlt',String(alt)); write('hudPower',String(power))
    write('hudHeading',String(heading).padStart(3,'0')+'°'); write('hudLoad',load.toFixed(1))
    write('sessionText',session); write('hudState',state)
    write('hudZoom',zoom>1.02?zoom.toFixed(1)+'×':'',true); write('hudPerformance',perf,true)
  }
}
