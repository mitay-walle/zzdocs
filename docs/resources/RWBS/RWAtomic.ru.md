# RWAtomic {#rwatomic-0x0014}

<div class="zz-meta"><span>Код секции <code>0x0014</code></span></div>

Секция [[RWAtomic]] внутри [[RWClump]] связывает фрейм и геометрию модели DFF. Обычно содержит [[RWStruct]]. См. [GTA Modding](http://www.gtamodding.com/wiki/Atomic_(RW_Section)).

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
| 4b   | uint | _frameIndex_
| 4b   | uint | _geometryIndex_
| 4b   |flags | Возможны флаги __CollisionTest__(0x01) и __Render__(0x04)
| 4b   | uint | Не используется

## Возможные вложенные секции {#possible-child-sections}

* [[RWGeometry]]
* [[RWExtension]]
    - [[RWSkinPLG]]
