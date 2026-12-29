# Swiss surface detail (V30)
A visual addition to the V29 Swiss renderer. The game enables the Swiss
scenery material atlas by default on both device profiles. Add
`?scenery=baseline` (or `&scenery=baseline` after another parameter) to
select the unmodified V29 shaders without downloading the atlas. The old
`?scenery=scan` experimental link continues to select the scans. This is not a
Mote WebGPU renderer integration; it borrows the concept of retaining coarse
appearance and introducing finer detail only when projected pixels resolve it.
No changes to terrain geometry, geographic imagery, visibility/game mechanics
or aircraft systems were made. The atlas is a cosmetic supplement, not surveyed
material identification or a representation of any specific real structure.

## Materials / provenance

CC0 assets from Poly Haven; downloaded the 1k diffuse and OpenGL normal JPGs.
- [Rock Ground](https://polyhaven.com/a/rock_ground)
- [Rocky Terrain](https://polyhaven.com/a/rocky_terrain)
- [Plaster Stone Wall 01](https://polyhaven.com/a/plaster_stone_wall_01)
- [Roof Tiles](https://polyhaven.com/a/roof_tiles)

`scripts/pack-scanned-scenery.py` produces four gzip-compressed 512px RGBA8
layers. They decode into one 4 MiB texture array, about 5.33 MiB with mipmaps
excluding overhead. The original orthophoto colour remains; scanned luminance
and a restrained normal-derived shading variation modulate fine-scale colour.
The facades retain the existing window pattern and base paint colour.
All four layers load before enabling; errors fall back to the baseline.
Distant surfaces become exactly the baseline as the texel footprint grows.

## Validation

`npm run build` succeeds. 24 selected scenery, visual-readiness and cockpit-art tests passed. Native GLES3
(llvmpipe) test uses the same shader on synthetic swatches; near mean absolute
RGB difference 2.706 levels; distant output is bit-identical to baseline.
See `scripts/render-scanned-proof.py` for reproducible material comparison.
An 800×500 native Chromium/SwiftShader smoke test also rendered the
production Three.js terrain and building shaders on an isolated synthetic
village. Both paths linked the same three shader programs without GL errors,
rendered 11 draws and 92 triangles, and changed no geometry. Default V30
loaded four local atlas files; the baseline fetched none. Switching the
material changed 234,815 of 400,000 RGB pixels (mean absolute channel
difference 1.306 on a 0–255 scale). This is deliberately subtle; a distant
view is not expected to gain new silhouettes.

These are shader and synthetic-scene comparisons, not pictures of a live
Swiss flight. Actual geographic streaming coverage, physical-device frame
time and the on-device appearance remain unverified.

Deployment receipt: V30 is packaged from the complete Site source with its
existing user-supplied local model chunks copied from public/models into
dist/models, including the original manifest. The initial incomplete
archive was not deployed. No model bytes were changed.
