# V44 scenic rendering pass
Reference: [Claude coded this flying game, six prompts apart](https://youtube.com/shorts/yX46otdY6KE), Hamza Shabbir, Dec 27 2026. Six recommendations were listed in the video description; playback itself did not complete in the browser. The [complete written guide](https://www.itsflxkzy.com/free/jet-prompts/?s=yt-jet) was subsequently read, including its disclosure that the reel is rendered offline at 10–20 samples/frame.

## Changes
- Island: existing baked ridge-noise terrain preserved. Steep slopes expose more stone using geometric orientation, blending three orthogonal projections of the existing CC0 rock texture to reduce stretched material. No new collision geometry or gameplay data. The later V44 candidate uses a 1024² offline visual relief bake, one million active deterministic water-droplet paths with sediment capacity, erosion/deposition; it alters the 2048² island albedo shading only, not height.bin.
- Island water: 60 directional spectral components baked as a 48×48×32 periodic 3D texture, blended with lower-amplitude analytic wave bands and micro-ripples; footprint filtering, normal-dependent Fresnel and crest foam. Period is 20 s; dispersion snapped to loop harmonics (maximum component error 14.21%); no physical water mesh displacement or mirrored scene pass. The first prototype produced regularly spaced white stripes, so it was rejected in favor of the irregular wave field.
- Lake: two subtle filtered directional waves beneath the existing texture-based ripples. Shoreline mask and underlying geographical imagery unchanged.
- Island and Swiss shared sky: Rayleigh-like sky gradient and warm sunward aerosol lobe, coordinated with cloud optical horizon blending. Island terrain haze analytically integrates altitude-dependent aerosol density along the visible ray. Existing world-anchored volumetric clouds and display grade remain, without an additional blur pass.
- Existing cockpit, assets, menus, model manifest, gameplay, geography and all vehicle controls are unchanged.

## Checks
Native fixture uses actual shipping height grid and albedo/rock/grass/sky texture plus the production shader and generated wave texture; actual cloud-density atlas and cloud shadow field, neutral city/other shadow comparators and no additional scenery or aircraft. The before/after is a native scenery diagnostic, **not a gameplay screenshot or physical GPU performance test**. Reproduce:
```
mkdir -p /tmp/tg-baseline
git show c07766a:src/gpu.js > /tmp/tg-baseline/gpu.js
git show c07766a:src/cloud-volume.js > /tmp/tg-baseline/cloud-volume.js
git show c07766a:dist/albedo.webp > /tmp/tg-baseline/albedo.webp
EGL_PLATFORM=surfaceless python scripts/render-tutorial-visual-proof.py /tmp/tg-baseline /tmp/visual-proof.jpg
```
The lake regression compared 146,303 deep-water samples on swapped source colors: both baseline and candidate show only one one-level RGB discrepancy; all 416,411 land pixels unchanged. Native cloud fixture verifies five camera configurations and GLSL linking. Physical GPU gameplay validation remains outstanding. Reusable [rendering skill](../skills/rendering/SKILL.md).


## New asset provenance and regeneration
- [Rock Face 03](https://polyhaven.com/a/rock_face_03) (CC0, Dario Barresi and Rico Cilliers) original 1K diffuse, OpenGL normal and AO downloaded via [asset API](https://api.polyhaven.com/files/rock_face_03). Packed 512² WebP diffuse and normal-XY+AO; original scan is color graded for the existing fictional mountain.
- `scripts/pack-cliff-scan.py <download-directory>` regenerates the two maps from those 1K JPEGs named Diffuse.jpg, nor_gl.jpg, AO.jpg. `scripts/bake-cliff-erosion.py /tmp/tg-baseline/albedo.webp` invokes the C++ erosion solver. One million active droplets, about 1.07 million accumulated erosion units and 516,280 deposited; visual height variation bounded by the source and loop caps; actual gameplay height.bin SHA256 unchanged. No physical relief changed.
- `python scripts/bake-ocean-spectrum.py` recreates the baked data and [60-mode report](ocean-spectral-bake.json).
- Current sky sun remains at its calibrated original angle; lower-sun profile, true sun-shadowed volumetric shafts, displaced water geometry/actual mirror pass, and motion-vector blur remain future separately benchmarked experiments. Existing volumetric density and cinematic tone curve remain. Do not claim offline-reel parity.
