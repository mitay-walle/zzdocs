# Models (Models[_v?])

Core models used in gameplay and scenery. The layout below covers `Models_v3`.

## Format

Array of `Model_v3`{#model_v3} records.

| Size | Type  | Description |
|------|-------|-------------|
|  4B  | uint  | some kind of index |
|      |zstring| model filename |
| 12B  | Vec3f | position |
| 12B  | Vec3f | direction vector |
| 12B  | Vec3f | scale |
|  4B  | uint  | color |
|  1B  | uint  | __unknown__ |
|  4B  | uint  | __unknown__ |
|  1B  | uint  | __unknown__ |
