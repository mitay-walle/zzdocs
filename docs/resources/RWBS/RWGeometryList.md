# RWGeometryList {#rwgeometrylist-0x001a}

<div class="zz-meta"><span>Section ID <code>0x001A</code></span></div>

RWGeometryList is usually the child of a [[RWClump]] section and only contains [[RWGeometry]] sections besides its own [[RWStruct]], which does not have very interesting data.

## Structure format

| Size | Type | Description |
|------|------|-------------|
|  4b  | uint | number of geometries

## Possible child sections

* [[RWGeometry]]
