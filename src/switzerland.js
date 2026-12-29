// Swiss airfield reference data for the game world. Positions are airport reference
// points; runway direction/length use the named runway where exact thresholds are
// not published in this compact game dataset. They are for gameplay, not navigation.
export const SWISS_ORIGIN = { lat: 46.8, lon: 8.23 }
const EARTH_A = 6378137, EARTH_E2 = 6.69437999014e-3
function ecef(latDegrees, lonDegrees, height = 0) {
  const lat = latDegrees * Math.PI / 180, lon = lonDegrees * Math.PI / 180
  const n = EARTH_A / Math.sqrt(1 - EARTH_E2 * Math.sin(lat) ** 2)
  return [
    (n + height) * Math.cos(lat) * Math.cos(lon),
    (n + height) * Math.cos(lat) * Math.sin(lon),
    (n * (1 - EARTH_E2) + height) * Math.sin(lat),
  ]
}
const originEcef = ecef(SWISS_ORIGIN.lat, SWISS_ORIGIN.lon)
const originLat = SWISS_ORIGIN.lat * Math.PI / 180, originLon = SWISS_ORIGIN.lon * Math.PI / 180
const west = [Math.sin(originLon), -Math.cos(originLon), 0]
const up = [Math.cos(originLat) * Math.cos(originLon), Math.cos(originLat) * Math.sin(originLon), Math.sin(originLat)]
const north = [-Math.sin(originLat) * Math.cos(originLon), -Math.sin(originLat) * Math.sin(originLon), Math.cos(originLat)]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export function swissLocal(lat, lon, height = 0) {
  const delta = ecef(lat, lon, height).map((n, i) => n - originEcef[i])
  return { x: dot(delta, west), y: dot(delta, up), z: dot(delta, north) }
}
// Map local west/up/north positions back to Swissimage XYZ tile space.
// Account for the curvature and height of the ellipsoid even near the borders.
export function swissTilePoint(p,zoom=16) {
 const [x,y,z]=originEcef.map((v,i)=>v+west[i]*p.x+up[i]*p.y+north[i]*p.z)
 const rho=Math.hypot(x,y)
 let lat=Math.atan2(z,rho*(1-EARTH_E2))
 for(let k=0;k<3;k++){
  const s=Math.sin(lat)
  lat=Math.atan2(z+EARTH_E2*EARTH_A*s/Math.sqrt(1-EARTH_E2*s*s),rho)
 }
 const half=2**(zoom-1)
 return [half*(1+Math.atan2(y,x)/Math.PI),half*(1-Math.asinh(Math.tan(lat))/Math.PI)]
}
const field = (id, name, lat, lon, elevation, runway, heading, length) => ({
  id, name, lat, lon, elevation, runway, heading, length,
})

export const SWISS_AIRFIELDS = {
  geneva: field('LSGG', 'Geneva Airport', 46.2381, 6.1089, 430, '04/22', 42, 3900),
  lausanne: field('LSGL', 'Lausanne–La Blécherette', 46.5453, 6.6167, 622, '18/36', 182, 875),
  yverdon: field('LSGY', 'Yverdon-les-Bains', 46.7625, 6.6139, 433, '05/23', 52, 875),
  payerne: field('LSMP', 'Payerne Air Base', 46.8433, 6.9151, 447, '05/23', 52, 2800),
  bern: field('LSZB', 'Bern Airport', 46.9141, 7.4972, 510, '14/32', 142, 1730),
  grenchen: field('LSZG', 'Grenchen Airport', 47.1816, 7.4172, 430, '06/24', 62, 1000),
  lesEplatures: field('LSGC', 'Les Éplatures', 47.0830, 6.7920, 1026, '06/24', 62, 1200),
  ecuvillens: field('LSGE', 'Ecuvillens', 46.7550, 7.0760, 699, '10/28', 102, 800),
  zurich: field('LSZH', 'Zürich Airport', 47.4647, 8.5492, 432, '16/34', 162, 3700),
  emmen: field('LSME', 'Emmen Air Base', 47.0922, 8.3050, 427, '04/22', 42, 2500),
  buochs: field('LSZC', 'Buochs Airfield', 46.9744, 8.3969, 450, '07/25', 72, 2000),
  meiringen: field('LSMM', 'Meiringen Air Base', 46.7445, 8.1097, 578, '10/28', 102, 2000),
  mollis: field('LSMF', 'Mollis Airfield', 47.0780, 9.0640, 448, '01/19', 12, 1900),
  altenrhein: field('LSZR', 'St. Gallen–Altenrhein', 47.4850, 9.5619, 398, '10/28', 102, 1500),
  sion: field('LSGS', 'Sion Airport', 46.2196, 7.3268, 482, '07/25', 73, 2000),
  samedan: field('LSZS', 'Samedan Airport', 46.5339, 9.8839, 1707, '03/21', 26, 1840),
  lugano: field('LSZA', 'Lugano Airport', 46.0042, 8.9103, 279, '01/19', 17, 1415),
  locarno: field('LSZL', 'Locarno Airport', 46.1608, 8.8780, 198, '08/26', 82, 980),
  stStephan: field('LSTS', 'St. Stephan Airfield', 46.4970, 7.4130, 1006, '14/32', 142, 1200),
  alpnach: field('LSMA', 'Alpnach Air Base', 46.9430, 8.2840, 439, '02/20', 22, 1500),
}

const scenarios = [
  ['jura-skyguard', 'Jura Skyguard', 'lesEplatures', 'air-defense', 47.20, 6.92, 'Protect the Jura training corridor from the incoming formation.'],
  ['rhone-watch', 'Rhône Valley Watch', 'sion', 'air-defense', 46.30, 7.48, 'Keep hostile aircraft away from the Rhône valley and return to Sion.'],
  ['oberland-intercept', 'Oberland Intercept', 'meiringen', 'air-defense', 46.66, 8.21, 'Intercept the formation before it reaches the high alpine pass.'],
  ['engadin-escort', 'Engadin Escort', 'samedan', 'escort', 46.58, 9.72, 'Escort a friendly flight through the Engadin basin under pressure.'],
  ['tessin-shield', 'Tessin Shield', 'lugano', 'air-defense', 46.12, 8.99, 'Protect the southern lake corridor from incoming aircraft.'],
  ['lake-geneva-escort', 'Léman Escort', 'lausanne', 'escort', 46.36, 6.58, 'Cover a friendly transport along the north shore of Lake Geneva.'],
  ['zurich-intercept', 'Zurich Intercept', 'zurich', 'air-defense', 47.57, 8.70, 'Intercept the contacts before they enter the Zürich airspace training box.'],
  ['rhine-sentinel', 'Rhine Sentinel', 'altenrhein', 'air-defense', 47.55, 9.43, 'Guard the eastern approach over the Rhine valley.'],
  ['fribourg-cover', 'Fribourg Cover', 'ecuvillens', 'escort', 46.82, 7.20, 'Keep the formation together above the Fribourg plateau.'],
  ['lake-lucerne-watch', 'Lake Lucerne Watch', 'alpnach', 'air-defense', 47.02, 8.35, 'Defend the lake and mountain corridor from a coordinated raid.'],
  ['neuchatel-strike', 'Neuchâtel Precision', 'yverdon', 'precision-strike', 46.97, 6.88, 'Destroy the marked training target, then return to the runway.'],
  ['bernese-escort', 'Bernese Oberland Escort', 'bern', 'escort', 46.72, 7.61, 'Escort a rescue flight through the mountain foothills.'],
  ['valais-stand-off', 'Valais Stand-off', 'sion', 'stand-off-strike', 46.31, 7.62, 'Strike the marked range target from standoff distance and recover at Sion.'],
  ['locarno-patrol', 'Locarno Lowland Patrol', 'locarno', 'air-defense', 46.25, 8.76, 'Clear the southern lowland corridor and protect the airfield.'],
  ['high-engadin-rescue', 'High Engadin Rescue', 'samedan', 'escort', 46.47, 10.02, 'Cover a rescue flight crossing the high valley; density altitude is high.'],
  ['grenchen-jura-strike', 'Grenchen Jura Strike', 'grenchen', 'precision-strike', 47.12, 7.18, 'Attack the marked target west of the Jura ridge and return to Grenchen.'],
  ['payerne-air-defense', 'Payerne Air Defense', 'payerne', 'air-defense', 46.95, 6.76, 'Hold the western approach and stop the raid before it reaches Payerne.'],
  ['buochs-mountain-escort', 'Buochs Mountain Escort', 'buochs', 'escort', 46.88, 8.55, 'Stay with the friendly flight through narrow central alpine terrain.'],
  ['mollis-alpine-strike', 'Mollis Alpine Strike', 'mollis', 'stand-off-strike', 47.16, 9.15, 'Hit the marked training site in the Glarus approach and recover at Mollis.'],
  ['geneva-lakeside-shield', 'Geneva Lakeside Shield', 'geneva', 'air-defense', 46.34, 6.02, 'Protect the western lake approach and return to Geneva.'],
]

const fighterPool = ['fa-18f', 'f-22', 'f-15', 'su-35', 'su-57', 'rafale-c']
const strikePool = ['fa-18f', 'f-15', 'su-35s', 'su-57', 'rafale-c', 'mirage-2000d']
const airDefenseLoadout = [
  { role: 'air-to-air-medium', storeId: 'aim-7', count: 2 },
  { role: 'air-to-air-short', storeId: 'aim-9', count: 2 },
  { role: 'flares', count: 6 }, { role: 'cannon', rounds: 480 },
]
const strikeLoadout = [
  { role: 'guided-bomb', storeId: 'gbu-12', count: 2 },
  { role: 'air-to-air-short', storeId: 'aim-9', count: 2 },
  { role: 'flares', count: 6 }, { role: 'cannon', rounds: 480 },
]
const standOffLoadout = [
  { role: 'stand-off', storeId: 'agm-65', count: 2 },
  { role: 'air-to-air-short', storeId: 'aim-9', count: 2 },
  { role: 'flares', count: 6 }, { role: 'cannon', rounds: 480 },
]

export const SWISS_MISSIONS = scenarios.map(([id, title, fieldId, role, targetLat, targetLon, brief], index) => {
  const airfield = SWISS_AIRFIELDS[fieldId]
  const strike = role === 'precision-strike' || role === 'stand-off-strike'
  const loadout = role === 'stand-off-strike' ? standOffLoadout : strike ? strikeLoadout : airDefenseLoadout
  return {
    id, title, brief, role,
    switzerland: true,
    aircraft: strike ? strikePool : fighterPool,
    launch: 'runway', recovery: 'runway',
    airfield, runway: airfield.runway,
    target: { lat: targetLat, lon: targetLon },
    objectiveName: strike ? 'MARKED RANGE TARGET' : (role === 'escort' ? 'FRIENDLY FLIGHT' : airfield.name.toUpperCase()),
    protect: strike ? null : role === 'escort' ? 'flight' : 'airfield',
    loadout: loadout.map(item => ({ ...item })),
    bogeys: strike ? [1, 2, 3] : [1, 2, index % 3 === 0 ? 4 : 3],
    region: fieldId,
  }
})

// Approximate metres above sea level from the local tangent frame.
// Match the geoid offset used for airfield elevation in the renderer.
export function swissAltitude(p) {
  return p.y + (p.x*p.x + p.z*p.z) / (2*6371000) - 50
}
