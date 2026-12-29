---
name: rendering
description: Improve or audit real-time game scenery, material lighting, atmospheric effects and water; preserve the original playable game and verify representative graphics and frame time.
---

Use the six techniques from [the flight-game visual tutorial](https://youtube.com/shorts/yX46otdY6KE) as a diagnostic checklist, not a renderer replacement. Start with existing capabilities; do not duplicate already functioning effects.

1. **Eroded terrain:** use coherent ridges, drainage, layered strata and talus. For fictional authored terrain, compare offline hydraulic/thermal erosion with original silhouettes while protecting roads, bridges, coast and gameplay contact geometry. Bake coarse relief and multi-scale material masks. Never substitute invented relief for geographic imagery. Texture-only erosion-style detail is not a hydraulic simulation.
2. **Surface response:** use licensed scanned PBR maps, mipmaps, roughness/normal response, slope/height/material masks and triplanar rock projection. Preserve the original asset geometry, albedo/livery and material scale. Avoid both wet-plastic and mirror-chrome appearances; water/snow/rock need distinct response.
3. **Water:** use multi-directional, non-harmonic swell, small ripples, Fresnel, depth/shore color and sparse crest foam. Fade subpixel waves with footprint/mips. Avoid uniform white stripes. Keep the original shoreline and compare at fixed cameras and advancing time. Bake spectral data if worthwhile; distinguish optical shader waves from geometry or fluid simulation.
4. **Atmosphere:** use one sun and sky palette across ground haze, cloud scattering and reflections. Distance/altitude-dependent molecular/aerosol approximation should separate distant terrain without washing out nearby surfaces. Do not double-apply filmic transforms to display-space shaders.
5. **Clouds:** volumetric density with soft edges, self-shadowed interiors, sun-facing highlights and world-anchored wind can improve sky-heavy games. Keep bounded volumes and use reduced step counts or a baked sky on weaker devices. Do not add expensive volumetrics to top-down games without a demonstrated visual need and benchmark.
6. **Cinematic finish:** restrained highlight shoulder, anti-aliasing, color/exposure calibration, bloom and optional motion-vector/depth-aware blur. Keep HUD, cockpit and player car readable. Never hide a rendering or geometry defect with blur.

## Evaluation and integration

- Inspect the shipped renderer, asset provenance and existing implementations first. Maintain camera, models, controls and simulation, including exact terrain/contact geometry unless a separately scoped geometry change is validated.
- Render paired frames from the same camera, time, weather and quality. Inspect near and distant materials, horizon, shore boundaries and frames in motion. Native shader tests are not gameplay captures or hardware FPS benchmarks; label them accordingly.
- Report frame-time p50/p95/p99, render scale, draw calls and triangles when actually measured on target hardware. Retain a simpler profile and roll back regressions. No new passes, larger textures or extra GPU cost without a measured benefit.
- Keep documentation and source reproducible; save license attribution and avoid paid assets unless requested.
