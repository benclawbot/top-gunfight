# Top Gunfight

**[Play the live game](https://top-gunfight.benclawbot.chatgpt.site/)** · **[The Project House](https://project-house.benclawbot.chatgpt.site/#/games/top-gunfight)**

Five mission sorties: Deck Shield, Runway Guard, Blue Water Escort, Precision Return and Deep Strike. Protect the carrier or island airfield, escort a friendly flight, strike marked sites, and recover on deck or runway. Choose among eight supplied aircraft, automatically matched weapons and Rookie, Veteran or Ace difficulty.

The game includes a detailed pilot cockpit, a fully adjustable chase camera, right-stick head tracking and zoom, cannon, air-to-air missiles, bombs and defensive flares. The pilot’s view follows a locked bogey; the jet still has to turn the sight onto it before firing.

## Run and test

```sh
npm install
npm run build
npm test
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080 after the server starts.

## Supplied model pack

The live Site serves the supplied aircraft, weapons and carrier GLBs as lossless chunks and verifies each reconstructed file against its SHA-256. Those large Blender files are not mirrored in this GitHub repository. Without them, this source uses its fallback aircraft visuals. To use the same originals locally, place the GLBs in a folder and run `node scripts/pack-models.mjs /absolute/path/to/the/glbs` before building.

## Controls

| Action | Controller | Keyboard |
| --- | --- | --- |
| Pitch / roll | Left stick | W / S, A / D |
| Throttle | RT / LT | R / F |
| Cannon | A | Space |
| Air-to-air missile | B | M |
| Flares | LB | X |
| Lock / head tracking | X / RB | T / H |
| Cockpit / chase | Y | C |
| Look / zoom | Right stick / hold R3 | Drag / mouse wheel |
| Pause | Menu | P / Esc |

Flight performance is modeled per aircraft with approximate stall, acceleration, drag, turn and altitude-dependent speed limits. It is a game simulation rather than flight training software.