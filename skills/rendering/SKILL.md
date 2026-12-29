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

## Full creator guide, and real-time adaptation

The [complete guide](https://www.itsflxkzy.com/free/jet-prompts/?s=yt-jet) discloses that its demonstration is offline, using 10–20 samples per output frame. Do not treat that as live-game performance.

- Test a deterministic million-droplet erosion pass on warped ridges, with sediment capacity, erosion/deposition and protected corridors. Apply the resulting high-frequency relief to material bakes first if collision geometry must be preserved. For new geometry, validate contact surfaces before shipment.
- Use three scales of scanned rock; grass on gentler terrain, patchy snow at high elevations, darkened shoreline minerals. Use the scanned normal/roughness where resolved; preserve original asset silhouettes.
- A 60-component directional spectrum can be baked into compact, looping slope/crest textures; record the dispersion approximation and loop error. Texture shading isn't physical surface displacement. Consider a reflected-scene render only when its cost and geometry justify it.
- Test low-angle illumination around 10° as a separately benchmarked artistic look: keep all environment, illumination, shadow and cloud projections coordinated. Height fog can use a closed-form extinction integral or reduced-resolution, shadow-conditioned ray marching.
- Brownian/Perlin-Worley density and precomputed cloud light attenuation can be baked and sampled with bounded volumes. Motion-vector blur and grading are final effects; never blur the actual dashboard/HUD to imitate a recording.
- Measure each effect independently on the target device and reduce sample/texture cost before compromising visible quality. No blanket claim that a cinematic offline render runs at 60 FPS.

## Cinematic master prompt: real-time adaptation

- First capture a matched reference camera, preserve silhouettes, layout, readability and input. Compare fixed-camera views as well as moving scenes. Retain gameplay HUD; optional clean screenshots may hide it explicitly.
- Establish one shared sky/light direction, consistent surface response and atmospheric scattering. Preserve baked GI and precomputed AO where useful; use warm direct and cooler hemispheric fill, calibrated material roughness, natural contact shadows, and approximate linear-light atmospheric transmittance. Dynamic GI and expensive ray tracing are not requirements.
- Keep natural material detail: restrained edge wear, layered roughness and resolved micro-normal detail. Use derivative or mip-based filtering to limit shimmer, bounded reflection/particle budgets and appropriate distance fades. Sun disks and highlights should be angularly filtered; keep bloom restrained and don't add heavy lens effects during play.
- Record evidence from native renders or gameplay captures accurately. A native material fixture is not a playable screenshot. Track frame time percentiles, draw calls, memory and actual hardware FPS before claiming performance. Avoid expensive new passes without measured benefit, retain cheap fallback profiles, and roll back regressions.
