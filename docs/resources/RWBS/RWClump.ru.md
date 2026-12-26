# RWClump {#rwclump-0x0010}

<div class="zz-meta"><span>Код секции <code>0x0010</code></span></div>

Корневая секция [DFF](../DFF.md). В этих файлах игра не хранит данные камер и источников света. Количество объектов можно проверить по вложенным секциям.

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | Количество атомов
|  4b  | uint | Количество огней <br>__optional__ Только после версии 0x33000
|  4b  | uint | Количество камер <br>__optional__ Только после версии 0x33000

## Возможные вложенные секции {#possible-child-sections}

* [[RWAtomic]]
* RWLight
* RWCamera
* [[RWFrameList]]
* [[RWGeometryList]]
* [[RWExtension]]
    * RWCollisionModel
