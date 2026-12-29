# V34 desktop decorative loader

The existing desktop building layer gets a bounded independent loading lane and cache reservation. Heavy vegetation or imagery can no longer occupy all of the cache entries and model-network slots belonging to the decorative buildings. Desktop uses the same aggregate limits as V33: 304 MiB cache target cap, 1,900 tiles, three detail downloads per origin across both lanes, one concurrent/new detail model decode per frame; desktop building hierarchy can traverse 24 rather than 16 container links before the existing drawable leaf. Drawable error target, frustum/ranges, geographic source, model positions, geometry, and flight/gameplay logic are unchanged. Mobile loading and cache policy retain the V33 settings.

In actual installed TilesRenderer/LRU fixtures:

- With a saturated vegetation/terrain cache, the dedicated building cache still accepts a decorative model; total configured limits stay equal.
- Both artificial detail backlogs drain with a combined maximum of one new model decode per frame, including the existing slow-frame feedback.
- A fictional box-shaped B3DM leaf behind 20 empty hierarchy containers renders on the new desktop policy (one request, one model, one visible tile), where the existing 16-link mobile policy renders zero. Existing standard, empty, and offscreen fixtures remain as expected.

These are generic decorative streaming tests, not an actual Swiss coverage benchmark or hardware desktop FPS measurement. No LiDAR or additional geographic data were incorporated. The whole real-world map continues streaming; only the material assets are baked and local. Exact real-world site reconstruction is not part of this arcade graphics pass.

Optional desktop test: append `?sceneryDebug=1` to display aggregate visible decorative model-tile counts and load errors in the attribution line. It does not expose coordinates, model identities or any flight information.
