# RWAtomicSection {#rwatomicsection-0x0009}

<div class="zz-meta"><span>Код секции <code>0x0009</code></span></div>

Фрагмент геометрии мира. Обычно вложен в [[RWPlaneSection]], а через неё в [[RWWorld]]. См. [разбор формата](https://github.com/kabbi/zanzarah-tools/blob/master/bsp-parser.coffee#L180).

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | _materialIdBase_
|  4b  | uint | _triangleCount_
|  4b  | uint | _vertexCount_
| 12b  | Vector | _bbox1_
| 12b  | Vector | _bbox1_
|  4b  | uint | Неиспользуемое поле 1
|  4b  | uint | Неиспользуемое поле 2
|      | Вектор[ ] | _vertices_
|      | Нормальный[ ] | _normals_ (1 на вектор)<br>__optional__ Только если флаги мира содержат норму.
|  4b  |  uint[]  | _colors_ (1 на вектор)<br>__optional__ Только если флаги мира содержат прелит
|      |TexCoord[]| _texCoords1_ (1 на вектор)<br>__optional__ Только если флаги мира содержат текстурированный или текстурированный2
|      |TexCoord[]| _texCoords2_ (1 на вектор)<br>__optional__ Если флаги мира содержат текстур 2
|      |Треугольник[ ]| _triangles_

### Normal {#normal}
| Размер | Тип | Описание |
|------|------|-------------|
|  1b  | uint | _x_
|  1b  | uint | _y_
|  1b  | uint | _z_
|  1b  |  int | _p_

### TexCoord {#texcoord}
| Размер | Тип | Описание |
|------|------|-------------|
|  4b  |float | _u_
|  4b  |float | _v_

### Triangle {#triangle}
| Размер | Тип | Описание |
|------|------|-------------|
|  2b  | uint | _m_
|  2b  | uint | _v1_
|  2b  | uint | _v2_
|  2b  | uint | _v3_

## Возможные вложенные секции {#possible-child-sections}

* [[RWExtension]]
    * [[RWBinMeshPLG]]
    * [[RWCollisionPLG]]
