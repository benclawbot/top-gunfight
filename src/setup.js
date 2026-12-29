import {MISSION,SWISS_FREE} from './sim.js'
import {AIRFRAMES,missionById,difficultyFor,loadoutFor} from './missions.js'
import {SWISS_AIRFIELDS} from './switzerland.js'

// Keep remembered hangar choices separate from active simulation state.
export function flightConfig(prefs,round=1){
 const {mode,airframeId,entry,rules,level,auto,open,expert}=prefs
 const mission=mode===MISSION?missionById(prefs.missionId):null
 const switzerland=mode===SWISS_FREE||!!mission?.switzerland
 const cfg={mode,round,airframeId,air:AIRFRAMES[airframeId].visualType,switzerland,
   entry:mission||switzerland?0:mode===1?(entry+round-1)%4:entry,
   rules,level,auto,open,expert,opponentModelId:airframeId==='f-22'?'su-35':'f-22'}
 if(mode===SWISS_FREE)cfg.fieldId=Object.hasOwn(SWISS_AIRFIELDS,prefs.fieldId)?prefs.fieldId:'payerne'
 if(!mission)return cfg
 const fit=loadoutFor(mission.id,airframeId)
 if(!fit.valid)throw new Error('Incompatible mission loadout')
 const threat=difficultyFor(mission.id,prefs.missionDifficulty)
 return {...cfg,...threat,missionId:mission.id,rules:0,level:threat.level-1,missionLevel:threat.level,loadout:fit.selected}
}
