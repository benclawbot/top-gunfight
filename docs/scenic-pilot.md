# Swiss scenic-flight pilot (civilian visualization)

Separate browser entry point: `scenic/index.html`. The original game JavaScript is unchanged.
The scene is a decorative single rural 1 km² model, not nationwide coverage,
survey-grade building geometry, or a navigation tool. The camera is a noncombat
automated flyover with orbit, zoom, village and landscape views.

## Sources and bake
- © swisstopo, [swissSURFACE3D](https://www.swisstopo.admin.ch/en/height-model-swisssurface3d), 2024 ordinary open data COPC release (not the restricted test-only sample).
- © swisstopo, [SWISSIMAGE](https://www.swisstopo.admin.ch/en/orthoimage-swissimage-10), one 3072² aerial image through the official geoservice.
- [Swisstopo OGD terms](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices).
- Poly Haven CC0 materials: worn plaster wall, terracotta roof tiles, roof slates 02. The plaster diffuse is lightly remixed.
- AmbientCG CC0: LeafSet016, LeafSet024 (existing canopy composite), Bark014.
- Original project sky, generated for the project.

The 37,222,662 measured points include 15,178,491 ground, 948,086 building,
and 20,803,907 vegetation returns. The visual model uses a 201² coarse height
grid, approximate decorative building archetypes and visual canopy samples.
The photo includes baked ground-contact shading. The asset file does not
include the original point cloud, geographic coordinates or a geographic index.
All scenery, textures and geometry descriptions are fetched locally before the
first rendered frame is presented. Tree groups are batched; distant forest
uses cheaper geometry. Static views redraw only when the camera changes.
The original LiDAR input is not included in the public build.

The small preview is not a finished Swiss-world upgrade: roof geometry and
canopy models are still approximations, one tile has visible limits, and
physical desktop GPU performance is not independently verified.

Input SHA-256 checksums (source data not included):

- 7440694477137d7b7680773cf326f70ffe92933ed4961bef9b402a9094972427  scene.laz
- 416c6547a46841e31978fd088f7a4c6ada9102e39d3db01da9e92430c80f9aa7  aerial3072.jpg

## Native visual checks
The [village view](scenic-close.webp) and [landscape view](scenic-overview.webp) are actual local WebGL screenshots, not concept renders. Chromium software renderer completed desktop flyover, village, landscape and portrait view without page/console errors. The three desktop views submitted 245,906–379,580 triangles and 25–46 draws. The model is still a first visual pilot. See the [native receipt](scenic-native-results.json).
