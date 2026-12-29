# V33: CC0 photographic foliage materials

The existing decorative foliage model silhouettes, placement and instancing are unchanged. The shared texture now contains photographed leaves and bark instead of the procedural V32 detail pattern. The original source material is public-domain-equivalent CC0, as stated by [ambientCG's license](https://ambientcg.com/index.php?page=license).

| Source | Used maps | Download |
|---|---|---|
| [Leaf Set 016](https://ambientcg.com/view?id=LeafSet016), surface photogrammetry, green oak leaves | Color, opacity | `https://ambientcg.com/get?file=LeafSet016_1K-JPG.zip` |
| [Leaf Set 024](https://ambientcg.com/view?id=LeafSet024), surface photogrammetry, green broadleaf | Color, opacity | `https://ambientcg.com/get?file=LeafSet024_1K-JPG.zip` |
| [Bark 014](https://ambientcg.com/view?id=Bark014), surface photogrammetry, fir bark | Color | `https://ambientcg.com/get?file=Bark014_1K-JPG.zip` |

Exact source JPEGs are retained in `cc0-foliage-sources/`, outside the published static build. Their SHA-256 values are recorded in `cc0-foliage-sources/SHA256SUMS`. No source models or additional geographic data are fetched. 

`python scripts/bake-cc0-foliage.py` deterministically composites original photographed leaf cutouts into a periodic, overlapping canopy, uses the supplied opacity masks and adds contact shadows. The RGB channels retain leaf colors in linear space; alpha stores the photographed bark's normalized linear luminance. Only the compact 256×256 RGBA atlas is embedded in the bundle (256 KiB; ~341 KiB including mipmaps). One shared texture, the same three near-canopy samples and one bark sample, same geometry and draw budget. Texture upload is still done at scene construction before the initial visual readiness and GPU fence; no remote texture request is needed.

![Baked CC0 canopy preview](cc0-foliage-canopy-preview.png)

The foliage atlas is an artistic composition of real scans, not a scan of the actual geographic trees. Mesh silhouette quality is still limited by the original decorative geometry. The full map remains streamed; this patch only affects its decorative foliage appearance.

## Verification

Native WebGL2 software-rendered A/B on the identical invented geometry using the production material hooks: both V32/V33 rendered 59 draw calls/3,640 triangles with matching mesh and instance transform hash (300820642), one shared texture, all three programs linked and zero GL or console errors. This is not a mobile FPS benchmark or a real Swiss gameplay screenshot. Twenty-six focused visual/streaming tests passed. 

![Actual native foliage fixture before and after](cc0-foliage-fixture.png)
