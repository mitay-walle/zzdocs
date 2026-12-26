# 2D Samples (2DSamples_v2)

2D sound effects. Their playback conditions are partly understood.

## Format

The section is an array of 2DSample structures.

| Size | Type  | Description |
|------|-------|-------------|
|  4B  | uint  | FX index |
|      |zstring| sound filename |
|  4B  | uint  | volume (0-100) |
|  4B  | uint  | loop count |
|  1B  | uint  | __unknown__ some flag |
