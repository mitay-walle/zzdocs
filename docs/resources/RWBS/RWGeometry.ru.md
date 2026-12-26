# RWGeometry {#rwgeometry-0x000f}

<div class="zz-meta"><span>Код секции <code>0x000F</code></span></div>

Геометрия модели. Секция входит в [[RWGeometryList]].

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | enum | _format_ (см. ниже)
|  4b  | uint | Количество треугольников
|  4b  | uint | подсчет вершин
|  4b  | uint | количество мишеней морфов (всегда должно быть 1)
|  4b  |float | _ambient_ <br>__optional__ только после 0x33000
|  4b  |float | _specular_ <br>__optional__ только после 0x33000
|  4b  |float | _diffuse_ <br>__optional__ только после 0x33000

__optional__  Только если формат не содержит нативный:

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  |uint[]| _prelitcolor_ <br>__optional__ Если формат содержит только Prelit
|      |TexCoord[,]| _texCoords_ (см. ниже)
|      |GTriangle[]| _triangles_
|      |MorphTarget[]|__обязательно__

### MorphTarget {#morphtarget}
| Размер | Тип | Описание |
|------|------|-------------|
| 12b  |Vector| Центр ограничивающей сферы
|  4b  |float | Радиус ограниченной сферы
|  4b  | bool | _hasVertices_
|  4b  | bool | _hasNormals_
|      |Вектор[ ]| __vertices__
|      |Вектор[ ]| __normals__ (1 на вершину)

### TexCoord {#texcoord}
| Размер | Тип | Описание |
|------|------|-------------|
|  4b  |float | _u_
|  4b  |float | _v_

### GTriangle {#gtriangle}
| Размер | Тип | Описание |
|------|------|-------------|
|  2b  | uint | _v2_
|  2b  | uint | _v3_
|  2b  | uint | _m_
|  2b  | uint | _v1_

### _format_enum {#format-enum}
| Имя            | ценность    |
|-----------------|----------|
| Tristrip        |0x00000001|
| Positions       |0x00000002|
| Textured        |0x00000004|
| Prelit          |0x00000008|
| Normals         |0x00000010|
| Light           |0x00000020|
|ModulateMaterialColor|0x00000040|
| Textured2       |0x00000080|
| Native          |0x01000000|

`Bits 16-23 (mask 0x00FF0000) in the format description give the number of texture coordinate sets (numTexSets).` - [gtamodding](http://www.gtamodding.com/wiki/RpGeometry) Если это значение равно 0, то _format_ определяет число наборов координат текстуры.

## Возможные вложенные секции {#possible-child-sections}

* [[RWMaterialList]]
* [[RWExtension]]
    * [[RWBinMeshPLG]]
    * [[RWMorphPLG]]
