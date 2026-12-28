[![Top Gunfight](dist/hero.png)](https://top-gunfight.benclawbot.chatgpt.site/)

# Top Gunfight

**[Play in your browser](https://top-gunfight.benclawbot.chatgpt.site/)** · [The Project House](https://project-house.benclawbot.chatgpt.site/#/games/top-gunfight)

Fly a Tomcat or a Super Hornet over a tropical island. Choose Continuous combat, a quick duel, a three-round series or free flight with a passive partner. Both aircraft have an adjustable pilot seat, a chase camera and separate zoom levels.

## Continuous flight

**Continuous** is the default mission. Each downed aircraft triggers a new encounter after two seconds. If you survive, you keep flying and receive fresh missiles and flares when the next opponent arrives. If you go down, you return over the lagoon. The score shows your kills and losses. Choose **Pause → End flight** to finish and replay the last 20 seconds.

**Free flight** keeps going when the companion goes down. It rejoins after two seconds. Assisted starts level the jet during the opening bank or dive until you steer. In both continuous modes the cannon reloads after 2.5 seconds when empty.

Choose **Quick duel** for a single encounter or **Three rounds** for a fixed series. These still have limited ammunition and a result screen after each encounter.

In every combat mode, if the rival flies into the terrain or a building, a replacement joins the same round. You keep your score. A victory requires a cannon or missile kill, or an engine fire caused by a hit.

## First flight

Select **Pursuit** under **Start** to begin behind the opponent with weapons live. Press **X** on your controller to lock the fighter. Follow it through the canopy, then bank and pull back to turn the aircraft. As you line up, the pilot looks forward again. Hold **A** for the cannon or press **B** when the missile indicator reads **READY**. Press **LB** to release flares when you hear the incoming warning.

For a head-on encounter, select **Coastal merge**. Missiles are held until the first pass unless you enable early launches. **Hotel pass** starts in a steep bank just above the waterfront. Level the wings and pull up promptly. **Above clouds** starts in a wide chase view, looking down at the lagoon.

| Action | Standard controller | Keyboard or mouse |
| --- | --- | --- |
| Pitch and roll | Left stick, pull to climb | W / S and A / D |
| Rudder | D-pad left / right | Q / E |
| Increase and decrease power | RT / LT, release to hold | R / F |
| Cannon | Hold A | Space |
| Missile | B | M |
| Flares | LB | X |
| Toggle visual lock | X | T |
| Toggle head tracking | RB | H |
| Cockpit or chase | Y | C |
| Look or orbit | Right stick | Drag |
| Zoom | Hold R3 and push up / down | Wheel |
| Center view, reset zoom | Tap R3, double tap R3 to reset | V, Z to reset |
| View adjustments | View | Tab |
| Pause | Menu | P or Esc |
| Hide overlays | | U |

On a phone, use the left pad to fly, slide THR for power and drag the right pad to look. Hold its center briefly and drag vertically to zoom. Double tap to reset. Pause to adjust the seat, field of view or chase camera. Presets and preferences stay in your browser. The browser may require a tap to enable fullscreen and audio.

## Flight views

The title above is original cover art. These four frames came from the WebGL renderer with the flight overlays hidden and cameras positioned to check the scenery and aircraft.

| Banked cockpit | Coastal pass |
| --- | --- |
| ![Tomcat cockpit over a reef](docs/cockpit.webp) | ![Hotel and palm trees seen through the canopy](docs/hotel.webp) |
| **Chase camera** | **Forward sight** |
| ![Twin-engine fighter chasing a banked rival](docs/chase.webp) | ![Pursuit over the airfield](docs/pursuit.webp) |

## Run and test

The ready-to-serve build is in `dist/`. Serve that directory over HTTP on localhost or HTTPS. Opening the HTML directly from a file manager will block asset loading in many browsers.

```sh
python3 -m http.server 8080 --directory dist
```

With Node 22 or newer and npm installed, rebuild the browser bundle and run the flight and controller tests.

```sh
npm install
npm run build
npm test
```

The two native build steps below are optional. Both generated outputs are already committed. The software renderer was built with Zig 0.13. The island bake needs a C++17 compiler and ImageMagick.

```sh
zig c++ -target wasm32-freestanding -O3 -ffast-math -fno-exceptions -nostdlib -Wl,--no-entry -Wl,--export-dynamic -Wl,--export-memory -Wl,--strip-all src/render.cpp -o dist/render.wasm
g++ -O3 -std=c++17 -fopenmp src/island.cpp -o /tmp/bake-top-gunfight
/tmp/bake-top-gunfight > island.ppm
convert island.ppm -quality 94 dist/albedo.webp
```

## How it works

The simulation advances in 1/120-second steps. The camera computes the target direction in aircraft coordinates and eases back to the sight as that angle closes. Moving your head never aims the weapons. A separate forward acquisition check controls missile readiness. Cloud banks and terrain can break visual contact.

WebGL 2 and a WebAssembly software renderer share the scene, aircraft geometry, terrain, and camera transforms. The cockpit combines curved textured surfaces with 3D interior parts and live instrument overlays. The Tomcat center mirror uses a separate rear view. Flight dynamics, weapons and damage are game approximations. The cockpit controls are decorative. Frame rate varies by hardware, particularly in software rendering.

[Art and library credits](dist/credits.txt) · [Barlow license](dist/barlow-license.txt) · [Three.js license](dist/three-license.txt)
