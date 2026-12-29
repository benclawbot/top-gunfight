# Swiss scenic regions V36
This is a civilian sightseeing viewer, not a combat map or flight navigation system.
It uses individually baked decorative local-coordinate terrain tiles. The whole country is **not** represented: eight distinct one-square-kilometre areas are available.

Source: ordinary public swissSURFACE3D products and SWISSIMAGE, © swisstopo. See [product information](https://www.swisstopo.admin.ch/en/height-model-swisssurface3d) and [OGD terms](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices). The raw georeferenced point clouds, military or operational data, and location indexes are not packaged. Textures from the existing scene are shared.

| Region | LiDAR year | Source returns | Decorative buildings | Canopy samples |
| --- | ---: | ---: | ---: | ---: |
| Fribourg foothills | 2024 | 37,222,662 | 146 | 7,206 |
| Lavaux vineyards | 2025 | 23,578,655 | 122 | 5,052 |
| Appenzell countryside | 2024 | 47,403,813 | 95 | 2,636 |
| Schwyz lakeside hills | 2024 | 34,242,050 | 40 | 4,971 |
| Bernese Oberland | 2022 | 15,940,919 | 52 | 9,118 |
| Valais forest slopes | 2021 | 24,117,067 | 0 | 14,732 |
| Ticino lakeside village | 2020 | 5,723,877 | 112 | 3,079 |
| Engadin alpine landscape | 2020 | 21,262,694 | 65 | 8,337 |

Total: 209,491,737 source returns, 632 stylized building approximations, 55,131 decorative canopy samples. Valais is a forested scenic slope with zero extracted buildings.

## Desktop efficiency
Each region loads its own elevation, aerial texture and model list. Shared materials are reused across visitor navigation. Simple textured quads substitute for frame/window box pairs. Nearby canopy detail is selected around the scenic focus; other tree groups are batched with cheaper shapes. The flyover displays measured rendered-frame intervals; static views render on demand. Balanced dynamically adjusts render resolution with hysteresis; High retains native scale and Performance fixes 70%. Physical desktop GPU FPS is unverified.

## Verified local render
All eight selectable scenes opened in a standalone Chromium WebGL software renderer. Each regional switch fetched only that region's three scenery assets plus shared resources; none fetched another region's data. No JavaScript/console errors were recorded. Actual landscape views at Performance scale submitted 204,200–697,796 triangles and 32–48 draw calls. A short Engadin flyover measured roughly 15 FPS on the software renderer (not a sustained hardware benchmark). High, Balanced and Performance selection, the closer view and portrait transition also rendered. See [the native screenshots](scenic-regions-v36.webp) and [test receipt](scenic-regions-v36-native.json).

All art and LiDAR-derived geometry remain approximate, and steep or bounded terrain samples can show tile edges. No claim of nationwide coverage or physical GPU performance is made.
