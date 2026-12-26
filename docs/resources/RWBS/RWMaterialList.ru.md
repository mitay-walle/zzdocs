# RWMaterialList {#rwmateriallist-0x0008}

<div class="zz-meta"><span>Код секции <code>0x0008</code></span></div>

Список материалов [[RWMaterial]] для [[RWGeometry]] или [[RWWorld]].

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | Количество материалов, включая материалы
|  4b  |uint[]|вещественные индексы

`A material index equals -1 if it is a material. If the material is an instance of a previously defined material, the index equals the base materials one.` - [gtamodding](http://www.gtamodding.com/wiki/Material_List_(RW_Section))

## Возможные вложенные секции {#possible-child-sections}

* [[RWMaterial]]
