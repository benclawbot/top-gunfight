# V37 – Continuous civilian scenic flight

Separate visual-only runtime launched from the existing hangar via **Swiss flight**. The original game JavaScript remains byte-identical. Eight departure choices and free camera movement with arcade controls, keyboard, gamepad and touch. Fly over the broader map continuously rather than viewing an isolated static region. The previous V36 scenic viewer is retained via **Region previews**.

## Visual scenery
- The public [DHM25/200m](https://www.swisstopo.admin.ch/en/height-model-dhm25-200m) dataset is coarsened to an 800 m wide-area elevation grid and baked with a low-resolution SWISSIMAGE national aerial backdrop. The coarse background is always available locally rather than waiting on remote terrain.
- Camera-local photographic detail is fetched from the official SWISSIMAGE WMS; newly loaded textures layer over the existing base, so a missing image does not reveal a neutral blank plane. Local texture requests are bounded and cached by the browser.
- The eight existing rural LiDAR patches are loaded when nearby; a patch contains its own finer elevation mesh, aerial texture, decorative building approximations, and canopy samples. The broad terrain image is locally cut underneath a ready patch to avoid surface overlap. Patch detail is visual only; it is not shared with the game or other systems.
- Public decorative building and vegetation tile layers are requested by the civilian viewer. The previously baked LiDAR building and canopy fallback is retained where a local patch is present and the relevant native detail layer is absent.
- © swisstopo; [OGD terms](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices). The national grid is a coarsened visual backdrop, not a survey product or navigation map. The entire Swiss countryside does not have high-detail baked LiDAR coverage. No aircraft combat or mission modifications.

## Desktop
Balanced (adaptive), High, and Performance (70% rendering resolution), plus an FPS indicator. Native regional detail layers and imagery remain dependent on provider latency. The current site is very close to its hosting archive limit. Physical desktop GPU performance remains unverified.
- 9d283f198f829202e09859954d54553001f7ff1a79e3614ad47ac9cd98641887  dhm.zip
- 359cb2b13421bb116f46254e63b01b24a45e578ae418c6c76587e08f73b0f556  national.jpg

## Native test
The exact standalone browser entry was rendered with Chromium WebGL software rendering and actual public imagery responses (not generated screenshots). The screenshot sequence shows a flight over the detailed Fribourg patch, then continuous movement **1,109 m in total, crossing outside its one-square-kilometre coverage** with nine real streamed photo tiles, then an Engadin departure with its own detailed local geometry. No page or console errors, and all 24 captured provider responses succeeded in the final pass. Native decorative tile visibility was zero in that short test, so no claim is made that the live provider's detailed 3D buildings or trees appear nationwide. The visible baked detail is confirmed for the two sampled regions; all eight offline asset sets passed validation. The software FPS (about 7–9 in the sampled flight) is not an integrated-GPU benchmark.

- [Actual render sequence](scenic-flight-v37.webp)
- [Native test receipt](scenic-flight-v37-native.json)
