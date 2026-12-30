[![Top Gunfight](docs/flight-deck.jpg)](https://top-gunfight.benclawbot.chatgpt.site/)

# Top Gunfight

**[Play in your browser](https://top-gunfight.benclawbot.chatgpt.site/)** · [The Project House](https://project-house.benclawbot.chatgpt.site/#/games/top-gunfight)

Fly the supplied fighter models over the original island or choose **Swiss Free Flight**. Switzerland uses streamed swisstopo quantized-mesh terrain, Swissimage aerial tiles, 3D buildings and desktop vegetation. The map uses a Swiss geodetic frame, with raycast terrain collision and a vivid blue atmospheric sky. The streamed Swiss world requires WebGL 2; the built-in software-rendering fallback remains available for the original island.

The mission catalog includes **20 Swiss sorties** across 18 named airfields, with runway-oriented takeoffs and recoveries, difficulty-scaled bogeys, and automatic air-to-air or strike loadouts. The compact game data uses airport reference points and runway designators, lengths and headings for gameplay; it is not a navigation database. Swiss terrain and imagery carry the on-screen **© swisstopo** credit. The terrain endpoint follows the [GeoAdmin terrain service](https://docs.geo.admin.ch/visualize-data/terrain-service.html); 3D building tiles follow the [GeoAdmin 3D Tiles service](https://docs.geo.admin.ch/visualize-data/3d-tiles.html). Aerodrome reference: [FOCA Swiss aerodromes](https://www.bazl.admin.ch/bazl/en/home/infrastructure/aerodromes.html).

All aircraft still have adjustable cockpit and chase views with separate zoom levels, plus the existing cannon, missile, flare, head-tracking and throttle controls.


## V46 · Arcade flight and visual presentation

A manually adjusted chase orbit is retained after stick release, camera switches and respawn. Hold R3 without moving it for 650 ms to reset angle and zoom; the existing hold-and-tilt zoom gesture remains. Inverted player flight no longer receives unwanted pitch/level corrections; low game speed produces descent rather than a forced nose rotation. The decorative scenery camera preserves pixel scale when widened, and independent buildings fade in more quickly. Existing scenery and geographical coverage are unchanged, and network-streamed assets can still take time to arrive.

Visual-only changes: miniature exterior accessories are placed against the displayed underside instead of floating, arcade streaks are subtler, bright screen-space flashes are reduced, and Swiss scene smoke uses one depth-tested point batch. Optional game announcements select available device-local English speech voices (enhanced voices preferred); no voice service or asset download is needed. These are fictional rendering and UI changes, not real aircraft, weapon or combat-system modeling. Original [Ace Combat 7 game presentation](https://www.bandainamcoent.com/games/ace-combat-7) was consulted as an arcade visual direction reference, not copied.

Verification: 149 automated checks; all eight provided aircraft's geometry-only accessory display checks; native shaders compiled with both depth configurations. Physical controller, mobile voice availability, actual network scenery load times and player-device FPS require device testing.

## V45 · Cinematic daylight and atmospheric separation

Warmer directional surface illumination, cool indirect fill and cloud shadow, bounded sun halo, coordinated richer sky/cloud color, and approximate linear-light aerial perspective. Less dominant repeated cliff shading. No new render passes, texture assets, changes to terrain geometry, or changes to gameplay. [Matched native scenery checks](docs/cinematic-visual-pass-v45.md). Physical-device FPS has not been measured.

## V44 · Eroded landscape and spectral water

One million offline erosion droplets for visual terrain relief, real CC0 cliff albedo/normal/AO, 60-mode directional ocean spectrum, lake optics and altitude-dependent atmospheric extinction. Existing game geometry and gameplay unchanged. [Visual pass notes](docs/tutorial-visual-pass.md) · [Reusable rendering skill](skills/rendering/SKILL.md).

## V34 · Desktop decorative buildings and CC0 architectural palette

Desktop reserves part of the existing visual cache and loading capacity for its decorative building layer instead of competing directly with foliage. Deeper empty hierarchy containers can reach existing model leaves while model error and visibility ranges remain unchanged. Mobile keeps its previous loading limits. A six-surface locally baked CC0 material palette adds plaster, stone, weathered timber, brick, slate and terracotta character to the existing decorative meshes, with the initial scene readiness gate waiting for the palette. The full geographic map remains streamed; no raw LiDAR or new geographic reconstruction was added.

See [desktop decorative loading](docs/desktop-decorative-loading-v34.md) and [material palette source notes](docs/building-material-palette.md). Append `?sceneryDebug=1` for visual model tile counts and errors.

## V33 · CC0 leaf and bark photography

The existing decorative tree shader now uses a locally baked 256² RGBA atlas made from ambientCG photo-scanned oak and broadleaf leaves plus fir bark (CC0). Actual leaf scan RGB and scanned bark luminance replace procedural texture channels while preserving the same geometry, instancing, light smoothing, startup upload and sampling budget. Source images and exact provenance are in [CC0 foliage material notes](docs/cc0-foliage-material.md).

## V32 · Textured decorative foliage and loading verification

An original, locally baked, shared mipmapped canopy/bark texture replaces the flat green vegetation shading. Soft directional light, instanced normals and natural color variation retain the existing geometry, coordinates, draw counts and scene assets. The texture is embedded in the game bundle and uploaded before the first scene frame. A generic fix makes empty model containers traverse to their existing drawable children without changing drawable-model dimensions, geometry or view ranges; a failed decorative layer no longer counts as ready. Initial preparation reports the failure instead of silently claiming success. The world map itself remains streamed and is not a baked offline map.

See [foliage material notes](docs/foliage-material.md) and [decorative loading QA](docs/decorative-loading-v32.md). The native A/B test represents invented trees; the independent fixture verifies generic model traversal, not real Swiss coverage on a phone.

## V31 · Mobile decorative scenery

Mobile now uses the existing shared depth cap for the scenery hierarchy, rather than stopping after 12 links even when none of the ancestors contains a visible model. Existing vegetation is enabled on mobile with a coarser screen-space error threshold; the mobile cache, download, parsing and fade limits are unchanged. No geographic datasets, relief, building meshes, aircraft, navigation, missions, or flight model are changed. The previously packed local texture atlas is retained. The world geometry still uses the existing streamed tiles; this release does not bake terrain or geographical model tiles.

Verification: 26 focused visual tests passed. A native Chromium portrait test of the actual scenery renderer using an invented 14-link village hierarchy produced 0 visible model tiles with the old mobile profile versus one building tile and one vegetation tile with the new profile. Draws increased from 1 to 3 and triangles from 2 to 3,210; all shaders linked and no GL or page errors occurred. This is a synthetic regression, not a geographic coverage or phone performance benchmark.

## V30 · Swiss surface detail

Nearby Swiss terrain now retains its aerial-image colour while scanned gravel and rock add fine grain. Rendered buildings use scanned plaster and roof tile over their existing wall, window and roof shapes. These materials are on by default on desktop and mobile, fade out as their detail becomes too small to see, and fall back to the original appearance if the texture pack cannot load. This pass adds no terrain relief or buildings and does not change vegetation or the island renderer. On a high-altitude view the two versions may look identical.

Compare the **same Swiss view** using the [normal version](https://top-gunfight.benclawbot.chatgpt.site/?v=30) and the [original surface shading](https://top-gunfight.benclawbot.chatgpt.site/?v=30&scenery=baseline). The source of the four CC0 scans and their GPU footprint are documented in [Swiss surface detail](docs/scanned-scenery-lab.md).

## V23 · Flight deck

Drag the aircraft to inspect it from any angle. Double-click to restore the starting angle. The Alpine dawn background is original generated artwork. The jet in front of it is the live 3D model. The preview uses a reflection probe, warm light and self-shadowing. The flight renderer adapts the materials to daylight.

Press **C** to switch between the cockpit and the chase camera. The two shared cockpit layouts have curved instrument panels, live instruments and radar. They represent the game's two cockpit families. Chase view keeps speed, altitude, load, throttle and fuel on the left, with weapons and countermeasures on the right. Hold **R** past full military power to see the afterburners or use **Left Shift**. **U** hides the HUD.

Detail continues to arrive in flight and depends on the network and GPU. Swiss clouds share the island's 3D density field. Sunlight through those volumes casts moving shadows across the streamed terrain.

| Cockpit | Afterburners over the island |
|---|---|
| ![Super Hornet cockpit and flight instruments](docs/flight-panel.jpg) | ![Chase view, engine plumes and telemetry](docs/flight-chase.jpg) |
| **Swiss Free Flight** | **Sortie briefing** |
| ![Low-altitude test pass over Sion](docs/flight-swiss.jpg) | ![Engadin Escort loadout and recovery information](docs/flight-brief.jpg) |

### Swiss scenery

The renderer streams high-resolution Swissimage photography separately from the elevation mesh. At low altitude it requests zoom 17 around the aircraft, with zoom 15 providing a wider view. Higher flights use zoom 16 for the inner area or just zoom 15 at cruising altitude. A smaller mobile cache limits memory. Missing photos fall back to the base terrain imagery.

Buildings use swisstopo geometry. Windows and glass use procedural shading; Swiss walls and roofs blend procedural architecture with scanned plaster and tile at close range. They approximate local architecture and do not identify the actual façade of each building. Desktop trees and buildings load in a wider field of view and fade in. Streaming can still lag during fast turns or over a slow connection.

## Flight setup

Open a tile to see its choices. Click or tap a row to apply it. Escape or Cancel keeps the previous selection. On a controller, move with the stick or D-pad, select with A and cancel with B.

- **Missions** lists five island and carrier sorties and twenty Swiss sorties. Choose the sortie, a compatible aircraft and a threat level, then select **Fly** to review the automatic loadout.
- **Swiss Free Flight** offers all eight aircraft and twenty starting airfields. Payerne is the default. The flight starts airborne, and a crash returns you to your selected airfield.
- **Defense and escort** require you to intercept incoming aircraft before they breach the marked area or reach the moving friendly flight. **Strike** requires a hit on the marked site. You can clear the skies first or break away after the hit.
- Follow the return marker and lower the gear. Approach the carrier at 140–180 knots or a runway at 145–215 knots. Keep the wings level and the descent gentle. Swiss runways accept either direction. These are game settings.

## Flight checks

The menu and simulator share `src/setup.js`. The catalog in `src/missions.js` and `src/switzerland.js` drives the compatible aircraft and weapons. The flight tests cover 132 allowed aircraft and sortie pairings at three threat levels, plus all 160 Swiss free-flight starts. The tests use an island height map and fixed Swiss airfield elevations. They simulate takeoff, stage combat and final approach, and fly the released strike weapons. Live Swiss terrain, imagery and model rendering require separate browser checks.

The hosted Site includes the supplied models. The GitHub checkout keeps the manifest and excludes the large model chunks. To reproduce all aircraft visuals, run `node scripts/pack-models.mjs /path/to/original-glbs` with the ten supplied files before building. Without the pack, the island uses built-in models, Swiss aircraft visuals are incomplete and the optional model integrity test skips.

## V42 · Swiss scenery and cockpit

[Geneva chase view](docs/real42.jpg) · [Look down](docs/down42.jpg) · [Left console](docs/left42.jpg) · [Right console](docs/right42.jpg)

The Swiss renderer admits queued building and vegetation work before the next animation frame can cancel its turn. Building detail fades from 5.7 to 7.8 km. A regional aerial layer and an intermediate layer at altitude extend ground detail beyond the foreground. Network speed and cache capacity still affect scenery during turns.

The Swiss analogue and modern panels share new photographic-style pilot and console textures on an extended cockpit mesh. Look down to see the knees, stick, throttle and harness. These details are visual. The cockpit previews show isolated WebGL renders with a solid sky and no flight readouts. The Geneva screenshot is from a streamed test flight with scenery counters enabled.

## V41 · Swiss flight

The hangar stays visible while the selected view loads. A compact progress strip replaces the setup controls. Flight starts automatically when the terrain, nearby imagery, buildings, vegetation and first GPU frame are ready. Cancel or retry if streaming stalls.

High Detail raises the Swiss render resolution within a pixel budget. Below 540 m above ground, desktop clients request a rolling 6 × 6 window of zoom 18 aerial tiles. The previous layers stay visible while these arrive. Timber, weathered roof colors, shutters and canopy shading are procedural approximations on the streamed geometry.

Lake Geneva uses a shoreline mask with animated wind ripples, sky reflections, sun glints and a shallow-water tint. The tint estimates proximity to shore, not surveyed depth.

[Isolated WebGL lake shader preview](docs/lake-shader.jpg) · The preview uses a flat test surface without streamed terrain.

Distant decorative meshes also use a depth-writing, opaque screen-door fade toward the existing orthophoto before their finite visual range clips them. This reduces the sharp border between rendered detail and aerial imagery without thinning near scenery. Terrain geometry, world camera, source assets and game mechanics are unchanged.

Verification: deterministic readiness tests (including missing coverage, timeout, queue and photo-fade completion, cancel/retry and GPU-fence polling) and native shader tests for 100% near detail, gradual mid-distance coverage and 0% beyond the detail boundary. Live Swiss streaming speed and physical-device frame rate remain to be verified on hardware.

## V27 — No visible filler in normal portrait framing

The portrait framing is refined again: the original photographic dashboard reaches just below the bottom edge (102% at the reported 925 × 2048 neutral view). No synthetic floor pixels appear in the bottom 3% in the default portrait proof for either original cockpit atlas. The shell remains available when the player deliberately changes the camera or chooses an extreme wide FOV, protecting lower gaps without stretching photographs. Landscape and exterior presentation remain unchanged. Ten offscreen views pass the lower-coverage checks; the default portrait comparison also checks pixel equality against the original photo rendered without the shell. This is a renderer test, not a live handset screenshot.

## V26 — Portrait cockpit reframing

Tall portrait displays now position the original photographic cockpit and its lower cabin together, lower in the frame. At the reported 925 × 2048 aspect and ordinary cockpit FOV, the dashboard's lower edge moves from approximately 78% to 94% of the view height (a 0.215 m presentation-only mounting offset). The offset is smoothly reduced for wider layouts and is zero in landscape. Wider FOV and zoom changes are bounded; the original panel, world camera, scenery, exterior view and gameplay are unchanged.

The two original atlases were rendered at five offscreen camera framings each. The bottom strip remained opaque in portrait, and landscape output was byte-identical to V25 in these isolated renders. The proof is not a live handset or flight screenshot.

## V25 — Continuous lower cockpit

Swiss cockpit framing on tall displays could expose the landscape below the lower edge of the photographic instrument atlas. The existing dashboard/canopy geometry and original atlas UVs are retained. An opaque, dark-painted lower cabin floor and short side returns join the panel edge, share its mount/rotation, and disappear with the cockpit in exterior view. This is a visual-only continuation of the cabin; it does not change any flight controls, aircraft geometry, or flight behavior.

Validation uses the two existing photographic cockpit atlases in native GLES3 with the exact shell shader and geometry. Both portrait views (including wider FOV and downward/side look) show no test background in the bottom strip; landscape checks preserve legitimate side windows and test the central half. See `node --test tests/alpine-cabin-shell.test.js` and `EGL_PLATFORM=surfaceless python scripts/render-alpine-cabin-proof.py /tmp/cabin-proof`. The test scene is not a live flight screenshot.

## V24 — Stable scenery delivery, higher-resolution backdrop

This pass retains the published V23 building/facade materials, foliage, cockpit, sky/exposure and rolling ground-photo overlay. The base imagery now uses a 512 × 512 compositor on desktop (previously 256 × 256) and allows source zoom levels up to 20. Desktop/mobiles use device-clamped anisotropic filtering and mipmaps; mobile retains the 256 × 256 budget. A sample of the actual [SWISSIMAGE](https://www.swisstopo.admin.ch/en/orthoimage-swissimage-10) provider confirmed imagery is available at levels 19 and 20.

Terrain, aerial imagery and decorative tiles now have dedicated lanes and per-frame hierarchy/parse/composite dispatch limits. One shared Draco decoder and tile cache serve the Swiss view. Display-cadence feedback staggers only background detail work without reducing the quality targets. V23's fade durations are retained, while concurrent fade-outs are bounded. See [Swiss visual streaming controls](docs/swiss-visual-streaming.md).

Synthetic CPU queue-burst p95 work decreased from approximately 42–45ms to 10–11ms in an ABAB controlled test; this also deliberately increased total drain time. It is not proof of faster full-world startup, real gameplay FPS or native GPU upload performance. The original map data, terrain geometry and gameplay remain unchanged.

## V22 — Lake Geneva shoreline continuity

The Swiss terrain imagery can have mismatched tile colors where Lake Geneva crosses the national border. V22 uses one world-registered, antialiased shoreline mask built from the full cross-border lake outline, instead of letting the imagery tile colors and coarse terrain shading determine deep-water color. A continuous blue-green surface, small animated ripples, sky tint and the existing cloud shadows apply on both sides. The narrow shoreline blends into the original imagery; outside the lake the terrain material is unchanged. This is a visual-only correction: no terrain geometry, collision data, or gameplay changes. The source is [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), relation [332617](https://www.openstreetmap.org/relation/332617), ODbL 1.0; see [data and regeneration notes](docs/leman-mask-license.md).

Validation: shoreline and shader tests plus native GLES3 comparison with deliberately mismatched imagery tiles. The rendered comparison confirms identical deep-water pixels across changed source tiles and unchanged land pixels. It is an isolated shader test, not a streamed Swiss gameplay screenshot.

## V21 — Cohesive atmosphere and cockpit presentation

The island and Swiss map now share the same lit 3D cloud density and optical shader, world-anchored cloud shapes, cirrus and atmospheric color palette. Terrain receives cached cloud-shadow lighting; the Swiss shadow cache follows world coordinates without rebuilding each frame. No artwork from the reference simulator is included. The shared flight status layout keeps the map attribution, controls and readouts separate on narrow screens. V23 uses a registered curved instrument panel on both maps and retains the shared flight readouts in the cockpit and on compact screens.

Visual reference: [DCS World volumetric weather white paper](https://www.digitalcombatsimulator.com/upload/medialibrary/4be/i4yclzs5ict5bkd1pe4bxrz0zqz1dffz/Volumetric_Weather_White_Paper.pdf). The arcade flight gameplay is unchanged.

Validation: `node --test tests/weather.test.js tests/cloud-atmosphere.test.js tests/flight-presentation.test.js` and `EGL_PLATFORM=surfaceless python3 scripts/check-weather-shaders.py`. Native offscreen cloud views validate the graphics shaders; they are not screenshots of streamed Swiss gameplay. Physical-device frame rate and the complete Swiss WebGL view still require hardware validation.

## Graphics in V5 · Atmosphere

V4 already included ray-integrated 3D cloud volumes on WebGL 2. V5 improves
their form and shading with varied billows, edge erosion, softer forward
scattering, cooler undersides and warm sunlit caps. Thin high-altitude cirrus
and altitude-dependent aerial haze add depth on WebGL. The software fallback
projects the same density volumes with bilinear resampling and revised lighting.

**Settings → Canopy rain (visual)** enables animated airflow-dependent streaks
in the island pilot view, on either island renderer. It is a decorative glass effect rather
than a precipitation or aerodynamic simulation. The cabin and instruments are
composited afterward. The FPS indicator now identifies the active renderer.
Adaptive/Performance/High detail still control the existing bounded cloud sample
budget. V5 does not introduce temporal reconstruction or dynamic campaign logic.

The graphics-only validation commands are:

```sh
node --test tests/weather.test.js
EGL_PLATFORM=surfaceless python3 scripts/check-weather-shaders.py
```

The optional EGL check needs a local GLES3 implementation. The browser preview
was checked in software mode; the three shader programs compiled and linked in
Mesa EGL. Physical hardware frame rate and cloud reconstruction quality have
not been established.

Reference: [Falcon BMS 4.38.2 release notes](https://wiki.falcon-bms.com/en/changelogs/4-38/update-2)
for volumetric cloud quality, atmospheric fog and canopy rain. Original
implementation; no BMS assets or code used.

## Graphics in V4 (previous release)

Start **Above clouds** to see how sunlight passes through the clouds and casts shadows over the reefs. Try **Hotel pass** to fly over the new waterfront, taxiways and hangars. In chase view, bank into a tight turn to see the tail shadows travel across the jet and vapor curl off the wingtips.

In **Settings → Rendering**, Adaptive adjusts resolution as you fly. High detail prioritizes image quality. Performance lowers resolution and the number of cloud samples. For full volumetric lighting, reflections and shadow maps, use a browser with hardware-accelerated WebGL 2. The software renderer uses softer projected views of the same cloud volumes and simpler lighting.

## Continuous flight

**Continuous** is the default mission. Each downed aircraft triggers a new encounter after two seconds. If you survive, you keep flying and receive fresh missiles and flares when the next opponent arrives. If you go down, you return over the lagoon. The score shows your kills and losses. Choose **Pause → End flight** to finish and replay the last 20 seconds.

**Free flight** keeps going when the companion goes down. It rejoins after two seconds. Assisted starts level the jet during the opening bank or dive until you steer. In both continuous modes the cannon reloads after 2.5 seconds when empty.

Choose **Quick duel** for a single encounter or **Three rounds** for a fixed series. These still have limited ammunition and a result screen after each encounter.

In duels and continuous combat, if the rival flies into the terrain or a building, a replacement joins the same round. You keep your score. A victory requires a cannon or missile kill, or an engine fire caused by a hit.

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
| Ground weapon | D-pad up | G |
| Landing gear | D-pad down | L |
| Next hostile | L3 | N |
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

The title above is original cover art. These matching views come from the game renderer with flight overlays hidden. Select a frame for the full-size view.

| V3 | V4 |
| --- | --- |
| ![Above the clouds in V3](https://raw.githubusercontent.com/benclawbot/top-gunfight/98f83411fce305c366430cd91004a9cc174768d8/docs/chase.webp) | ![Above the clouds in V4](docs/chase.webp) |
| ![The hotel pass in V3](https://raw.githubusercontent.com/benclawbot/top-gunfight/98f83411fce305c366430cd91004a9cc174768d8/docs/hotel.webp) | ![The hotel pass in V4](docs/hotel.webp) |
| ![Banked cockpit in V3](https://raw.githubusercontent.com/benclawbot/top-gunfight/98f83411fce305c366430cd91004a9cc174768d8/docs/cockpit.webp) | ![Banked cockpit in V4](docs/cockpit.webp) |
| ![Pursuit in V3](https://raw.githubusercontent.com/benclawbot/top-gunfight/98f83411fce305c366430cd91004a9cc174768d8/docs/pursuit.webp) | ![Pursuit in V4](docs/pursuit.webp) |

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

WebGL 2 and a WebAssembly software renderer share the scene, aircraft geometry, terrain, and camera transforms. The cockpit combines curved textured surfaces with 3D interior parts and live instrument overlays. The Tomcat mirrors sample a separate rear view. The camera, controls and aircraft motion work the same way on both renderers. Flight dynamics, weapons and damage are game approximations. The cockpit controls are decorative. Frame rate varies by hardware, particularly in software rendering.

[Art and library credits](dist/credits.txt) · [Barlow license](dist/barlow-license.txt) · [Three.js license](dist/three-license.txt)

## Rendering notes

The WebGL renderer builds three local density volumes, integrates their shading toward the sun at startup and samples them along the view ray in flight. A projected opacity texture carries cloud shadows onto the ocean and island. A static depth map covers the airfield and buildings. A separate moving map follows the player aircraft. A short position history records both wingtips for replay. The visible cloud contours approximate the flight model’s simpler visibility checks.

Visual references include the [DCS volumetric weather paper](https://www.digitalcombatsimulator.com/upload/medialibrary/4be/i4yclzs5ict5bkd1pe4bxrz0zqz1dffz/Volumetric_Weather_White_Paper.pdf), [X-Plane’s lighting notes](https://developer.x-plane.com/2021/11/photometric-lighting-what-is-it-and-why-do-we-need-it/) and [Microsoft Flight Simulator 2024’s environment overview](https://www.flightsimulator.com/msfs2024-preorder-now-available/). The implementation and cloud volumes were made for this game.

### V29 — Wide photographic cockpit (Swiss Free Flight)

Two original ImageGen decorative cabin plates replace the narrow photographic panel in Swiss Free Flight. The wider artwork extends the side consoles and canopy rails, preserves the existing visual display registration, and retains the portrait lower-panel treatment. The magenta background is keyed out; the scenery remains rendered separately. Both plates settle before the initial view is revealed, with the original panel as a load-error fallback. Island artwork and gameplay are unchanged.

The generated WebP assets are included in `dist/cockpits/`. The image preparation and native offscreen comparison scripts are in `scripts/`. The eight offscreen portrait/desktop/FOV comparisons use actual panel geometry with a synthetic background, not captured gameplay. Actual streamed Swiss flights and physical-device performance remain to be checked.

### V35 — Swiss scenic-flight visual pilot

The hangar now links to a standalone, noncombat [Swiss scenery viewer](https://top-gunfight.benclawbot.chatgpt.site/scenic/index.html?v=35). A 2024 swissSURFACE3D rural square kilometre and SWISSIMAGE aerial imagery are baked into a coarse local decorative scene, with approximately 146 textured buildings and 7,206 canopy samples. The browser does not fetch the original LiDAR survey or connect this viewer to the game/mission runtime. The entire country **has not** been baked. See [the scenic pilot notes](docs/scenic-pilot.md).

### V36 — Eight-region Swiss scenic viewer

[Open the civilian scenic viewer](https://top-gunfight.benclawbot.chatgpt.site/scenic/index.html?v=36) and select one of eight independently baked one-square-kilometre rural areas. The new locations span Lavaux, Appenzell, Schwyz, the Bernese Oberland, Valais, Ticino and Engadin, alongside Fribourg. Only the selected region's scenery is loaded; material textures are shared. Choose Balanced, High or Performance graphics and view the actual flyover FPS and resolution scale. The original game runtime is unchanged. See [V36 details](docs/scenic-regions-v36.md).

### V37 — Continuous Swiss civilian scenic flight

Open **Swiss flight** from the hangar, or launch [continuous Swiss scenery](https://top-gunfight.benclawbot.chatgpt.site/scenic/flight.html?v=37). You can actually control the sightseeing aircraft, choose camera, adjust speed and visit all eight previously baked LiDAR regions. Fly beyond their borders without changing pages: a coarse national elevation and aerial-imagery base remains visible while camera-local SWISSIMAGE details stream. The eight existing local 1 km² high-detail scenic patches appear near their rural visual locations. Original combat runtime remains byte-identical. This is a separate civilian entry point, not a weapon or navigation simulation; national terrain is coarse and the detailed LiDAR baking is not nationwide.

### V38 — Original Swiss Free Flight, integrated visual bake

The separate V37 sightseeing prototype is retired from the hangar; its previous flight URL redirects to the original game. Choose **Swiss Free Flight** using the existing mode selector. Existing aircraft models, cockpit, controls, game simulation, missions and terrain collision continue unchanged.

The eight existing coarsened LiDAR scenery sets are now used as a visual-only, camera-local overlay within that existing free-flight renderer: textured local decorative buildings and canopy samples where native detail is absent, and a softly blended aerial texture on the original rendered terrain. Other modes never load or display the local bake. This is not a full-country LiDAR bake; no new precise survey mesh, gameplay geometry or navigation system has been added.

### Swiss cockpit views · V47

![Swiss front, lower and rear cockpit render checks](docs/cockpits47.jpg)

The Swiss WebGL renderer selects the panel by airframe ID. Flight displays use simulated attitude, speed, altitude, heading and nearby contacts. Generated artwork supplies fixed switches, surface wear, pilot and seat detail. The canopy uses a tinted reflection shader. These are visual approximations with shared console and rear artwork. The island renderer remains separate.

* The generic Eagle uses an [F-15C reference](https://downloads.justflight.com/support/manuals/DCDesignsF-15EagleManual.pdf#page=15). The [Super Hornet](https://studylib.net/doc/28476124/-12-01-2004-12-01-2004-0--revision---f18-ef-000) uses a Block II style front seat.
* The [F-22](https://raptor4007.com/cockpit.html) and [Rafale C](https://www.dassault-aviation.com/en/defense/rafale/synthesise-and-facilitate/) use right-hand sticks and distinct display layouts. The [Mirage 2000D](https://www.petit-fichier.fr/2014/12/07/dossier-crash-mirage-2000d-lfso-1/dossier-crash-mirage-2000d-lfso.pdf#page=4) retains conventional gauges.
* The two [Su-35 family](https://milavia.net/aircraft/su-35/su-35.htm) entries share twin screens with different default pages chosen for gameplay. The [Su-57](https://redsamovar.com/2018/02/16/dossier-sukhoi-su-57-pak-fa-la-releve-de-la-garde/) has a wider pair and upper strip.

### Swiss startup · V48

![Geneva High Detail startup test](docs/geneva48.jpg)

Swiss flights can launch while distant scenery and other aircraft artwork stream. After eight seconds the loader accepts stable visible terrain with a local surface hit, nearby imagery, detail coverage or completed detail layers, and the selected cockpit ready or using its fallback. After eighteen seconds optional assets can finish during flight. Runway confirmation and a completed graphics frame are still required where applicable. Missing terrain keeps Retry and Cancel available.

### Lausanne departure · V49

![Léman Escort in Edge after takeoff](docs/leman49.jpg)

Swiss runway starts now request terrain directly below the aircraft and limit mesh detail near the runway so terrain can load within the cache budget. Takeoff, collision and recovery share the measured surface. Léman Escort gives the player more time to intercept the incoming flight from the west. The hangar displays the aircraft without an opacity transition. Readable errors can be dismissed, and rejected objects remain available in the browser console.

### Game error reporting · V50

The hangar reports failures from the flight engine bundle and its initialization. Unrelated browser and extension promise rejections remain in the browser console. The regression check covers the disconnected-provider message and verifies that genuine bundle load failures remain visible.

### Dynamic illumination and grounded scenery · V51

![Fixed-camera Lausanne render at four times of day](docs/day-cycle51.jpg)

Swiss and island flights now advance through a summer day in 60 minutes of active flight time. Each departure begins at 15:00. The HUD shows the simulated local time. The Swiss renderer uses one moving sun with directional shadows at normal and High Detail quality, cooler sky fill, a prefiltered environment probe, physically based building materials and animated cloud shading. Lake reflections and cockpit brightness follow the same clock. Night windows and moonlight make the changing conditions visible. The island renderer uses the dynamic sky and sun with its existing baked scenery shadow data.

Swiss preparation now checks that raycast terrain is at a plausible geographic elevation. A dedicated downward terrain camera and a bounded startup mesh budget prioritize the local ground before exposing the flight. The four comparison frames use the same camera and aircraft pose; their clock was advanced by the local render test harness. The illumination is a real-time approximation of indirect light, with local shadow maps. The test does not establish full GPU ray-traced global illumination or hardware frame rates.
