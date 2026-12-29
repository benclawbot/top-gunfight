# V43 scenic rendering pass
Reference: [Claude coded this flying game, six prompts apart](https://youtube.com/shorts/yX46otdY6KE), Hamza Shabbir, Dec 27 2026. Six recommendations were listed in the video's description; playback itself did not complete in the browser.

## Changes
- Island: existing baked ridge-noise terrain preserved. Steep slopes expose more stone using geometric orientation, blending three orthogonal projections of the existing CC0 rock texture to reduce stretched material. No new geometry, physics data or assets. This is material detail, not a hydraulic erosion bake.
- Island water: three directional wavelength bands with decorrelated phase, existing micro-ripples, footprint filtering, local Fresnel, crest foam and adjusted reflection highlight; no water mesh displacement. The first prototype produced regularly spaced white stripes, so it was rejected in favor of the irregular wave field.
- Lake: two subtle filtered directional waves beneath the existing texture-based ripples. Shoreline mask and underlying geographical imagery unchanged.
- Island and Swiss shared sky: Rayleigh-like sky gradient and warm sunward aerosol lobe, coordinated with cloud optical horizon blending. Existing world-anchored volumetric clouds and display grade remain, without an additional blur pass.
- Existing cockpit, assets, menus, model manifest, gameplay, geography and all vehicle controls are unchanged.

## Checks
Native fixture uses actual shipping height grid and albedo/rock/grass/sky texture plus the production shader and generated wave texture; neutral shadow comparators and no additional scenery or aircraft. The before/after is a native scenery diagnostic, **not a gameplay screenshot or physical GPU performance test**. Reproduce:
```
mkdir -p /tmp/tg-baseline
git show c07766a:src/gpu.js > /tmp/tg-baseline/gpu.js
git show c07766a:src/cloud-volume.js > /tmp/tg-baseline/cloud-volume.js
EGL_PLATFORM=surfaceless python scripts/render-tutorial-visual-proof.py /tmp/tg-baseline /tmp/visual-proof.jpg
```
The lake regression compared 146,303 deep-water samples on swapped source colors: both baseline and candidate show only one one-level RGB discrepancy; all 416,411 land pixels unchanged. Native cloud fixture verifies five camera configurations and GLSL linking. Physical GPU gameplay validation remains outstanding. Reusable [rendering skill](../skills/rendering/SKILL.md).
