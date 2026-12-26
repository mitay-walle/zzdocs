# 3D Samples (3DSamples_v2)

Positional sound effects. Their playback conditions are partly understood.

## Format

The section is an array of 3DSample structures.

| Size | Type  | Description |
|------|-------|-------------|
|  4B  | uint  | FX index |
|      |zstring| sound filename |
| 12B  | Vec3f | position |
| 12B  | Vec3f | forward |
| 12B  | Vec3f | up |
|  4B  | float | minimal distance |
|  4B  | float | maximum distance |
|  4B  | uint  | volume (0-100) |
|  4B  | uint  | loop count |
|  4B  | uint  | falloff (probably priority based on distance) |
