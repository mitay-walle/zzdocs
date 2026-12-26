# Потоки RenderWare {#basic-information}

Формат RenderWare Binary Stream используется для хранения моделей DFF и геометрии мира BSP. Секции образуют дерево. Секция содержит либо данные, либо вложенные секции.

Типичный узел включает [заголовок](#header-format), [[RWStruct]], дочерние секции и [[RWExtension]] с данными плагинов. Часть структуры описали [сообщество моддеров GTA](http://www.gtamodding.com) и [kabbi](https://github.com/kabbi). Назначение некоторых полей в ZanZarah пока неизвестно.

## Формат заголовка {#header-format}

| Размер | Тип | Описание |
|------|------|-------------|
| 4b   | uint | идентификатор раздела
| 4b   | uint | размер раздела, включая разделы для детей или данные;
| 4b   | uint | Версия RenderWare ID

## Типы секций, используемые в Занзарахе {#section-types-used-in-zanzarah}

### Разделы перечня {#list-sections}
* [[RWAtomic]]
* [[RWAtomicSection]]
* [[RWClump]]
* [[RWExtension]]
* [[RWFrameList]]
* [[RWGeometry]]
* [[RWGeometryList]]
* [[RWMaterial]]
* [[RWMaterialList]]
* [[RWPlaneSection]]
* [[RWTexture]]
* [[RWWorld]]

### Разделы данных {#data-sections}
* [[RWStruct]]
* [[RWString]]
* [[RWMorphPLG]]
* [[RWSkinPLG]]
* [[RWBinMeshPLG]]
* [[RWAnimationPLG]]
* [[RWCollisionPLG]]
