# Map markers (map.cfg)

`map.cfg` stores marker positions and scene IDs. Its relationship to the internal marker list remains unknown.

## Format

| Size | Type | Description          |
|------|------|----------------------|
|  4B  | uint | count of map markers |
|      |MapMarker[]| the array of [map markers](#mapmarker) |

### MapMarker

| Size | Type | Description |
|------|------|-------------|
|  4B  | int  | X position on the map |
|  4B  | int  | Y position on the map |
|  4B  | enum | section of the marker (see [sections](#section)) |
|  4B  | uint | scene id of the marker |

### Section

| Value |       Name      |
|:-----:|-----------------|
|   1   | FairyGarden     |
|   2   | EnchantedForest |
|   3   | MountainWorld   |
|   4   | DarkSwamp       |
|   5   | ShadowRealm     |
|   6   | RealmOfClouds   |
|   7   | London          |

## Ingame display

`BITMAPS/MAP001T.BMP` holds the map image. Each byte of `BITMAPS/MAP001M.RAW` identifies the [region](#section) for one pixel of the 640 × 480 map. A region appears when the player owns its map.

Hover within 50 pixels of a marker to see the scene name, even when the marker is hidden.
