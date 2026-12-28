# Aircraft and mission balance

This is the public reference sheet for the new sortie system. Public performance figures anchor the aircraft profiles; the game model still has to account for altitude, fuel, stores, and the player's energy state. Published top speed is a ceiling, not a target turn speed.

## Aircraft references

| Supplied model | Public reference | How it should feel in game |
| --- | --- | --- |
| F/A-18F Super Hornet | The U.S. Navy lists Mach 1.8+ and a multirole fighter/attack role. | Stable carrier multirole jet; forgiving approach and recovery; balanced acceleration and turn energy. |
| F-22 Raptor | USAF lists Mach 2 class and supercruise; its fact sheet also describes thrust vectoring and advanced flight controls. | Strong acceleration and energy retention; high-end sensor/stealth mission bonus; no free turn-rate advantage at every speed. |
| F-15 Eagle | USAF describes high thrust-to-weight and low wing loading as the basis for tight turns without rapidly losing speed. | Strong climb and sustained turning; larger visual target than stealth fighters. |
| Su-35 / Su-35S | UAC lists 2.25 Mach at altitude, 1,400 km/h near the ground, and thrust vectoring. | High agility at low speed, with a clear energy cost after hard maneuvers. |
| Su-57 | UAC identifies it as a fifth-generation multirole aircraft for air, ground, and sea tasks. | Low-observability and sensor advantage; keep turning and acceleration values conservative where reliable public figures are absent. |
| Rafale C | Dassault lists Mach 1.8, up to +9 g, and an approach speed below 120 knots. | Responsive multirole jet with precise handling and strong recovery performance. |
| Mirage 2000D | The French Ministry of the Armed Forces describes a precision strike aircraft, including terrain-following at low altitude. | Strike specialist with a heavier attack load and useful low-level handling; slower to regain energy when loaded. |
| USS Enterprise CVN-65 | U.S. Department of Energy history lists 1,123 ft length and speed above 30 knots. | Carrier deck is a moving landing surface. Recovery uses a short, arrestor-assisted landing envelope. |

The speed cap follows each airframe's published Mach class and an altitude-adjusted speed-of-sound estimate. Thrust, roll response, turn response, stall speed, drag, and mounted-store drag use conservative game tuning so that each aircraft has a distinct energy profile without treating its maximum speed as a normal cruise target.

Sources: [U.S. Navy F/A-18E/F fact file](https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/2383479/fa-18a-d-hornet-and-fa-18ef-super-hornet-strike-fighter/), [USAF F-22 fact sheet](https://www.af.mil/About-Us/Fact-Sheets/Display/Article/104506/f-22-raptor/), [USAF F-15 fact sheet](https://www.af.mil/About-Us/Fact-Sheets/Display/Article/104501/f-15-eagle/), [UAC Su-35](https://uacrussia.ru/en/aircraft/lineup/lineup/su-35/), [UAC Su-57](https://uacrussia.ru/en/aircraft/lineup/military/su-57/), [Dassault Rafale performance data](https://www.dassault-aviation.com/en/defense/rafale/specifications-and-performance-data/), [French Ministry Mirage 2000D factsheet](https://www.defense.gouv.fr/sites/default/files/ministere-armees/Fiche%20LPM%20-%20Mirage%202000D.pdf), and the [U.S. Department of Energy Naval Nuclear Propulsion Program history](https://www.energy.gov/sites/default/files/2021-07/2020%20United%20States%20Naval%20Nuclear%20Propulsion%20Program%20v3.pdf).

## Sorties

1. **Deck Shield** — Launch from the Enterprise, intercept a mixed bogey group before it reaches the carrier, then recover on deck. Difficulty changes spacing, coordination, and reserve fuel rather than making every enemy faster.
2. **Runway Guard** — Take off from an island airfield and stop an incoming strike before it reaches the runway. Land back on the same field to complete the sortie.
3. **Blue Water Escort** — Protect a friendly flight and carrier group while handling an intercept at changing altitude. Threat count grows by difficulty, with clear windows to regroup.
4. **Precision Return** — Use the strike aircraft's guided-bomb fit against marked ground targets, then defend the return leg and land on the runway.
5. **Deep Strike** — Use the supplied Kh-29 stand-off weapon against a marked site, defend the return leg, and recover on the runway.

## Loadout and model handling

- Choose stores from mission role, aircraft compatibility, and the actual weapon collection. Air defense gets air-to-air missiles and flares; precision strike gets guided bombs plus a small self-defense missile reserve; escort prioritizes air-to-air weapons and defensive stores.
- Mounts and launched stores use the matching named weapon meshes from the supplied collection. A strike is counted only when the weapon reaches the marked target area; aircraft kills alone do not complete strike sorties.
- Keep the supplied GLB geometry, normals, UVs, textures, and hierarchy intact. Load the original files lazily by mission so the full-resolution assets do not all occupy memory at once.
- Use a supplied cockpit and its existing details when present. Add only game instruments or labels as separate overlays; do not replace cockpit geometry.
- For damage, detach existing named components first. If an asset is a single mesh, split or hide regions from its original triangles and preserve the source material and texture data. Do not build a substitute aircraft.
- Difficulty scales opponent count, timing, aim quality, and objective pressure together. It must not grant invulnerable targets or force a mission to end on a timer without completing its objective.
