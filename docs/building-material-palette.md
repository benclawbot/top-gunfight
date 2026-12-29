# Decorative architectural scan palette (V34)

Six CC0 Poly Haven materials provide more visual variety to the existing
building models. No source meshes, coordinates, visibility, geographic
imagery, geography or gameplay are changed. The material selector is a
continuous illustrative palette, not a survey or identification of the actual
construction of any real building.

## Sources and license

All six assets are published under [Poly Haven's CC0 asset license](https://polyhaven.com/en/license).
We use the free 1K JPEG diffuse/albedo and OpenGL normal maps for each of the
following assets, rebaked into a compact RGB + relief array.

| Index | Material | Official asset |
|---:|---|---|
| 0 | Worn plaster | [Poly Haven Worn plaster](https://polyhaven.com/a/worn_plaster_wall) |
| 1 | Weathered limestone wall | [Poly Haven Weathered limestone wall](https://polyhaven.com/a/stone_wall) |
| 2 | Weathered timber planks | [Poly Haven Weathered timber planks](https://polyhaven.com/a/worn_planks) |
| 3 | Red brick wall | [Poly Haven Red brick wall](https://polyhaven.com/a/brick_wall_02) |
| 4 | Roof slates | [Poly Haven Roof slates](https://polyhaven.com/a/roof_slates_02) |
| 5 | Terracotta roof tile | [Poly Haven Terracotta roof tile](https://polyhaven.com/a/roof_tiles) |

The public asset files are downloaded directly from the official asset CDN at
`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/ASSET/ASSET_KIND_1k.jpg`
(`KIND` is `diff` or `nor_gl`). Put them in a folder as
`ASSET-diff.jpg` and `ASSET-nor_gl.jpg`, then use
`python scripts/pack-building-palette.py <folder> public/scenery/building-palette.rgba.gz`.
The packed RGB retains the photographed source colors; a restrained
decorative material grade creates visibly distinct plaster, stone, timber,
brick, slate and terracotta finishes. The alpha channel captures mild
normal-derived relative relief. Roof sampling follows the existing sloped roof
surface rather than projecting texture from a fixed world plane.

## Startup and resource use

One local gzip packed texture file, shared by all decorative building
materials: 1,233,341 compressed bytes; six 256×256 RGBA8 layers, 1,572,864
decoded bytes, approximately 2 MiB including mipmaps. No external runtime
texture download. The same startup scenery readiness gate now also waits for
the locally baked palette to decode or fall back. If unavailable, the
previous material renders unchanged. Asset loading and timeout do not
disable the original scenery atlas.

Near surfaces use one material sample (two only in soft crossfade regions).
At distance the new sampling fades away; facade and roof samples are skipped
on the opposite surface. The old materials, mesh topology and other rendering
paths remain intact.

## Verification

33 selected scenery and material tests pass. Native Chromium/SwiftShader
1000×560 fictional village fixture renders 17 draws and 146 triangles under
the previous, candidate and unavailable-palette materials. Identical geometry
and transform hash 3910186353; all three shader programs linked each time,
no page/GL errors. The candidate changes 81,671 pixels of the 560,000 pixel
scene (mean absolute RGB channel difference 4.99 levels); the unavailable
palette is pixel-identical to the prior material. The candidate uses one
extra shared GPU texture.

The fixture is synthetic: it verifies real shader code and local asset
decoding, not actual geographic-stream coverage, on-device appearance,
hardware FPS or gameplay. `scripts/building-material-fixture.js` can be
bundled as ESM using esbuild. Use `?baseline` for the old shader,
`?unavailable` to force the exact old material, or default for the candidate.

### Source image SHA256s

- `worn_plaster_wall-diff.jpg`: `f769bee35504ff713e89e89d2b64c1eb3c373dd184973ac8706310f19fd63efe`
- `worn_plaster_wall-nor_gl.jpg`: `5d1dc80a354fc7de3f0ada286176b56d50067c85c9f95140aadf7d5db15adee1`
- `stone_wall-diff.jpg`: `390969aead48d9a10ac731a5e0af8761cc4ed89faa02ba775b913930b4398d87`
- `stone_wall-nor_gl.jpg`: `801d7ff8bc472e5ad95872546c19a4c63cc776060b4ced629fece2d08591964e`
- `worn_planks-diff.jpg`: `698c09b337375a9aae12a76ad09ff2fda11d735e6c1bbb18d72875bd61988db6`
- `worn_planks-nor_gl.jpg`: `b3e072db06ad12fbd1f32b4183f892104232f24200ac7e4b273d7f855c58af10`
- `brick_wall_02-diff.jpg`: `e80aad85ff49b70af5e554d28adf1009adca409fe5d89c2647595254f972df9c`
- `brick_wall_02-nor_gl.jpg`: `ee1d7b11786a6c26245c02d6041aef0cda03431fc06a7509111575ce12bf422c`
- `roof_slates_02-diff.jpg`: `de3d2729ab385c5f7dd7106d3b435c737f6d2c3ea8883cea37de53cec2a34867`
- `roof_slates_02-nor_gl.jpg`: `32be0c0ba1565856156a315dc98a773d72f1a03415930657b8a8ad62bf60c1bf`
- `roof_tiles-diff.jpg`: `1b30c1f0a9d3f761afb1354d95b36990fc670fac5f811889af8cb2ab682c8e66`
- `roof_tiles-nor_gl.jpg`: `1eb4e911e3d1b38c7c3b06bdecb6fde5f9646dca5498caf67ffa651cb6cb8d8c`

![Native fictional material before and after](building-material-fixture.png)
