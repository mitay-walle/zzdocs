# SKA

SKA stores actor animations as keyframes. This RenderWare format has no [RWBS](./RWBS/index.md) sections.

## Data format

| Size | Type | Description |
|------|------|-------------|
|  4b  | uint | number of frames
|  4b  | uint | _flags_ __unused__
|  4b  |float | _duration_
|      |KeyFrame[]| the frames

### KeyFrame

| Size | Type | Description |
|------|------|-------------|
| 16b  |Quaternion|Bone rotation
| 12b  |Vector|Bone position
|  4b  |float | _time_
|  4b  | uint | data offset of parent frames
