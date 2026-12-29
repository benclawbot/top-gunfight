# Lake Geneva shoreline data

The file `src/leman-mask-data.js` is a separate derived geographic database, distributed under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Attribution: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Source: [relation 332617 (Le Léman)](https://www.openstreetmap.org/relation/332617), version 367, retrieved 2026-12-29. The exact downloaded input digest is recorded with the data. The derived raster is a 2048 × 1024 mask using the game's established visual coordinate projection, with a lightly feathered shoreline. The source snapshot is available through the OSM history; the complete equivalent derived data is included in the RLE module. The water shader and other game sources are distinct from this OSM-derived mask.

Regenerate (the current OSM relation may have been updated since this snapshot):

```sh
curl -L https://api.openstreetmap.org/api/0.6/relation/332617/full -o leman.osm
python scripts/bake-leman-mask.py leman.osm src/leman-mask-data.js
```

Pillow is required for the offline bake. No additional data service, license key, or at-runtime download is required. The original imagery remains credited to swisstopo. The mask is not for mapping or navigation.
