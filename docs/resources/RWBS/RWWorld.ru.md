# RWWorld {#rwworld-0x000b}

<div class="zz-meta"><span>Код секции <code>0x000B</code></span></div>

Корневая секция [BSP](../BSP.md) с заголовком геометрии мира. См. [описание kabbi](https://github.com/kabbi/zanzarah-tools/blob/master/bsp-parser.coffee#L101).

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | bool | _rootIsWorldSector_
| 12b  |Vector| _invWorldOrigin_
|  4b  |float | _ambient_
|  4b  |float | _specular_
|  4b  |float | _diffuse_
|  4b  | uint | Общее количество треугольников
|  4b  | uint | Общее количество секторов авиации
|  4b  | uint | Общее количество мировых секторов
|  4b  | uint | _colSectorSize_
|  4b  | enum | _format_ (см. ниже)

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
| NativeInstance  |0x02000000|
| SectorsOverlap  |0x40000000|

## Возможные вложенные секции {#possible-child-sections}

* [[RWMaterialList]]
* [[RWPlaneSection]]
* [[RWAtomicSection]]
* [[RWExtension]]
