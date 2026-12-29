# V45 cinematic daylight pass

This visual-only pass adapts the cinematic master brief to the existing fictional-island renderer and shared sky. The existing fixed sun direction, cloud density bake and weather shadow projections remain intact. A low-angle sun is not claimed.

* Warm direct terrain response and cooler indirect fill follow the existing terrain normals and baked topographic illumination. Cloud shadows attenuate direct light while retaining blue fill. Reduce redundant relief contrast on scanned cliffs.
* Separate height-dependent aerosol extinction and molecular extinction; composite the aerial perspective in approximate linear light and narrow the forward-scattering lobe. Nearby scenery remains clearer, avoiding excess mist.
* Share a deeper zenith, coordinated horizon and twilight-warm forward scattering color with volumetric cloud shading and sky reflections. Filter the small angular sun disk with fragment derivatives.
* No extra assets, texture fetches or render passes; original mesh geometry and existing baked visuals are preserved. No update to aircraft, HUD, gameplay, navigation, geographic terrain or flight mechanics. Not full dynamic GI or ray-traced shadows.

## Native verification

Reproduce the matched scenery comparison:

```
mkdir -p /tmp/v44-visual
git show e27fefdd:src/gpu.js > /tmp/v44-visual/gpu.js
git show e27fefdd:src/cloud-volume.js > /tmp/v44-visual/cloud-volume.js
git show e27fefdd:dist/albedo.webp > /tmp/v44-visual/albedo.webp
EGL_PLATFORM=surfaceless python scripts/render-tutorial-visual-proof.py /tmp/v44-visual /tmp/v45-comparison.jpg
```

The native GLES3 fixture uses the shipped height mesh, current albedo, scanned cliff maps and spectral ocean bytes, existing weather bake and production GLSL. Two matched scenes compare the mountain ridge and coastline, and near-water swell. These captures are scenery-only renderer output, not whole-game screenshots or a physical-device benchmark. Water still moves between sampled times at the same camera. Physical integrated-GPU frame-time measurements remain outstanding.
