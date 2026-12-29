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

`npm run build` succeeds. 17 selected visual tests pass. Native GLES3
(llvmpipe) test uses the same shader on synthetic swatches; near mean absolute
RGB difference 2.706 levels; distant output is bit-identical to baseline.
See `scripts/render-scanned-proof.py` for reproducible material comparison.
Not a live game screenshot. Actual Three.js full-scene rendering, hardware
performance and the complete Swiss streaming view have not been verified.
Do not interpret the swatches as an actual game before/after or a performance
benchmark.
