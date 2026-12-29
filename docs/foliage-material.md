# Original decorative foliage material (V32 candidate)

The previous tree shader shaded every triangle uniformly, using a high-contrast
triangle normal and piecewise color blocks. The new material retains the exact
existing meshes and positions. It introduces a shared trilinearly mipmapped
128×128 RGBA detail texture baked deterministically by
`scripts/bake-foliage-pattern.py`. The grayscale canopy channel depicts
overlapping leaves; the bark channel is used only when a source material name
identifies bark, trunks, wood, stems or branches. This is newly generated
original material, not geographic imagery.

A tri-planar world-space lookup avoids stretched leaf patterns on vertical
surfaces. Color variation occurs at two scales; softly weighted lighting uses
interpolated normals when present and a derivative-based fallback otherwise.
Leaf texture lookup fades away with the projected texel footprint. Geometry,
positions, tile data, visibility limits and mobile budgets do not change.
No new geographic asset or data provider is used. The one shared texture is
64 KiB un-mipped (about 85.3 KiB including mips), embedded in source; there is
no extra fetch or per-frame texture generation. It is decoded synchronously
when the vegetation renderer registers its material plugin, before any model
can draw. The existing covered first-render readiness stage uploads its
mipmaps before reveal.

## Verification

Native Chromium/SwiftShader 640×640 fictional scene compares the former V31
material and this material on the **same** invented tree clumps, using production
Three.js hooks. All shader programs linked, no browser or GL errors; both
rendered exactly 59 draws and 3,640 triangles. Mesh coordinate and transform
hash is equal in both paths (300820642). Includes four independently rotated and nonuniformly scaled mesh instances. The instancing normal transform follows the same inverse-transpose for orthogonal scaled matrices as the standard Three.js normal shader. One shared texture is used in the new
path. This is a material regression/appearance fixture, not an actual game
screenshot or physical phone performance benchmark.

`scripts/foliage-material-fixture.js` is the reproducible fixture entry:
bundle with esbuild, load in a standalone blank document, use
`?baseline` for the original shader, then compare with default query. The tree
texture helps visually, but a low-polygon silhouette stays low-poly.

![Fictional foliage material before and after](foliage-material-fixture.png)
