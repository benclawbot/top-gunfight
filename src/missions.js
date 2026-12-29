import { SWISS_MISSIONS } from './switzerland.js'

export const AIRFRAMES = {
  'fa-18f': { name: 'F/A-18F Super Hornet', asset: 'boeing_fa-18f_super_hornet_-_free.glb', role: 'multirole', carrier: true, maxMach: 1.8, visualType: 1, flightModel: { thrust: 1, turn: 1, roll: 1, drag: 1.02, stall: 51 }, weaponRoles: ['air-to-air-medium', 'air-to-air-short', 'guided-bomb', 'unguided-bomb', 'stand-off', 'flares', 'cannon'] },
  'f-22': { name: 'F-22 Raptor', asset: 'f-22_raptor_-_fighter_jet_-_free.glb', role: 'air-superiority', carrier: false, maxMach: 2, visualType: 0, flightModel: { thrust: 1.22, turn: 1.08, roll: 1.05, drag: .96, stall: 54 }, weaponRoles: ['air-to-air-medium', 'air-to-air-short', 'guided-bomb', 'flares', 'cannon'] },
  'f-15': { name: 'F-15 Eagle', asset: 'mcdonnell_douglas_f-15_eagle_fighter_jet.glb', role: 'air-superiority', carrier: false, maxMach: 2.5, visualType: 0, flightModel: { thrust: 1.18, turn: 1.08, roll: 1.02, drag: .98, stall: 49 }, weaponRoles: ['air-to-air-medium', 'air-to-air-short', 'guided-bomb', 'unguided-bomb', 'stand-off', 'flares', 'cannon'] },
  'su-57': { name: 'Sukhoi Su-57', asset: 'sukhoi_su-57_felon_-_fighter_jet_-_free.glb', role: 'multirole', carrier: false, maxMach: 2, visualType: 0, flightModel: { thrust: 1.14, turn: 1.14, roll: 1.08, drag: .97, stall: 52 }, weaponRoles: ['air-to-air-medium', 'air-to-air-short', 'guided-bomb', 'stand-off', 'flares', 'cannon'] },
  'su-35': { name: 'Sukhoi Su-35', asset: 'sukhoi_su-35_-_fighter_jet_-_free.glb', role: 'air-superiority', carrier: false, maxMach: 2.25, visualType: 0, flightModel: { thrust: 1.12, turn: 1.2, roll: 1.16, drag: 1.01, stall: 56 }, weaponRoles: ['air-to-air-medium', 'air-to-air-short', 'guided-bomb', 'stand-off', 'flares', 'cannon'] },
  'su-35s': { name: 'Sukhoi Su-35S', asset: 'su-35s_flanker-e_sead__russian_af_warno_mod.glb', role: 'multirole-strike', carrier: false, maxMach: 2.25, visualType: 0, flightModel: { thrust: 1.1, turn: 1.17, roll: 1.14, drag: 1.03, stall: 57 }, weaponRoles: ['air-to-air-medium', 'air-to-air-short', 'guided-bomb', 'stand-off', 'flares', 'cannon'] },
  'rafale-c': { name: 'Rafale C', asset: 'rafale_c_air-to-air_2__french_af_warno_mod.glb', role: 'multirole', carrier: false, maxMach: 1.8, visualType: 1, flightModel: { thrust: 1.06, turn: 1.12, roll: 1.1, drag: 1, stall: 49 }, weaponRoles: ['air-to-air-medium', 'air-to-air-short', 'guided-bomb', 'stand-off', 'flares', 'cannon'] },
  'mirage-2000d': { name: 'Mirage 2000D', asset: 'mirage_2000d_strike_3__french_af_warno_mod.glb', role: 'strike', carrier: false, maxMach: 1.4, visualType: 0, flightModel: { thrust: .91, turn: .96, roll: .96, drag: 1.08, stall: 53 }, weaponRoles: ['air-to-air-short', 'guided-bomb', 'unguided-bomb', 'stand-off', 'flares', 'cannon'] }
}

export const STORES = [
  { id: 'aim-7', name: 'AIM-7 Sparrow', role: 'air-to-air-medium', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'AIM-7 Sparrow_8' },
  { id: 'r-77', name: 'R-77', role: 'air-to-air-medium', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'R-77_9' },
  { id: 'r-27', name: 'R-27', role: 'air-to-air-medium', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'R-27_11' },
  { id: 'aim-9', name: 'AIM-9 Sidewinder', role: 'air-to-air-short', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'AIM-9 Sidewinder_12' },
  { id: 'gbu-12', name: 'GBU-12 Paveway II', role: 'guided-bomb', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'GBU-12 Paveway II_10' },
  { id: 'jdam', name: 'JDAM', role: 'guided-bomb', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'JDAM_1' },
  { id: 'kab-500l', name: 'KAB-500L', role: 'guided-bomb', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'KAB-500L_3' },
  { id: 'agm-65', name: 'AGM-65 Maverick', role: 'stand-off', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'AGM-65 Maverick_4' },
  { id: 'kh-29', name: 'Kh-29', role: 'stand-off', model: 'missile__bomb_collection_-_fighter_jets_-_free.glb', node: 'Kh-29_2' }
]

const CORE_MISSIONS = [
  { id: 'deck-shield', title: 'Deck Shield', brief: 'Launch from the Enterprise, intercept the incoming formation before it reaches the carrier, then recover on deck.', role: 'air-defense', aircraft: ['fa-18f'], launch: 'carrier', recovery: 'carrier', loadout: [{ role: 'air-to-air-medium', storeId: 'aim-7', count: 2 }, { role: 'air-to-air-short', storeId: 'aim-9', count: 2 }, { role: 'flares', count: 6 }, { role: 'cannon', rounds: 480 }], bogeys: [1, 2, 3], protect: 'carrier' },
  { id: 'runway-guard', title: 'Runway Guard', brief: 'Stop an inbound strike from reaching the island airfield, then return to the runway.', role: 'air-defense', aircraft: ['f-22', 'f-15', 'su-35', 'su-57'], launch: 'runway', recovery: 'runway', loadout: [{ role: 'air-to-air-medium', storeId: 'r-77', count: 4 }, { role: 'air-to-air-short', storeId: 'aim-9', count: 2 }, { role: 'flares', count: 6 }, { role: 'cannon', rounds: 480 }], bogeys: [1, 2, 4], protect: 'airfield' },
  { id: 'blue-water-escort', title: 'Blue Water Escort', brief: 'Protect the friendly flight through a layered intercept and return to the Enterprise.', role: 'escort', aircraft: ['fa-18f'], launch: 'carrier', recovery: 'carrier', loadout: [{ role: 'air-to-air-medium', storeId: 'aim-7', count: 4 }, { role: 'air-to-air-short', storeId: 'aim-9', count: 2 }, { role: 'flares', count: 6 }, { role: 'cannon', rounds: 480 }], bogeys: [2, 3, 4], protect: 'flight' },
  { id: 'precision-return', title: 'Precision Return', brief: 'Use a compatible guided-bomb fit on the marked target, defend the route home, and land at the airfield.', role: 'precision-strike', aircraft: ['mirage-2000d', 'f-15', 'su-35s'], launch: 'runway', recovery: 'runway', loadout: [{ role: 'guided-bomb', storeId: 'gbu-12', count: 2 }, { role: 'air-to-air-short', storeId: 'aim-9', count: 2 }, { role: 'flares', count: 4 }, { role: 'cannon', rounds: 480 }], bogeys: [1, 2, 3], protect: null },
  { id: 'deep-strike', title: 'Deep Strike', brief: 'Hit the marked hardened site with stand-off weapons, break contact, and recover on the runway.', role: 'stand-off-strike', aircraft: ['mirage-2000d', 'su-35s', 'su-57'], launch: 'runway', recovery: 'runway', loadout: [{ role: 'stand-off', storeId: 'kh-29', count: 2 }, { role: 'air-to-air-short', storeId: 'aim-9', count: 2 }, { role: 'flares', count: 4 }, { role: 'cannon', rounds: 480 }], bogeys: [1, 2, 3], protect: null }
]

export const MISSIONS = [...CORE_MISSIONS, ...SWISS_MISSIONS]

export function missionById(id) { return MISSIONS.find(mission => mission.id === id) || MISSIONS[0] }
export function availableAircraft(mission) { return mission.aircraft.map(id => AIRFRAMES[id]).filter(Boolean) }
export function loadoutFor(missionId, aircraftId, stores = STORES) {
  const mission = missionById(missionId), aircraft = AIRFRAMES[aircraftId]
  if (!aircraft || !mission.aircraft.includes(aircraftId)) return { valid: false, selected: [], missing: mission.loadout.map(item => item.role), aircraft: null }
  const selected = [], missing = [], builtIn = new Set(['flares', 'cannon'])
  for (const item of mission.loadout) {
    if (!aircraft.weaponRoles.includes(item.role)) { missing.push(item.role); continue }
    if (builtIn.has(item.role)) { selected.push({ ...item, installed: true }); continue }
    const store = stores.find(candidate => candidate.id === item.storeId && candidate.role === item.role)
    if (store) selected.push({ ...item, store })
    else missing.push(item.role)
  }
  return { valid: missing.length === 0, selected, missing, aircraft }
}
export function difficultyFor(missionId, difficulty = 1) {
  const mission = missionById(missionId), level = Math.max(1, Math.min(3, Math.round(difficulty) || 1))
  return { level, bogeys: mission.bogeys[level - 1], accuracy: [.34, .48, .62][level - 1], reactionDelay: [1.25, .92, .68][level - 1], coordination: [.22, .48, .72][level - 1] }
}
