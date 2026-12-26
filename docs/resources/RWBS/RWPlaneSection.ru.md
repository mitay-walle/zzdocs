# RWPlaneSection {#rwplanesection-0x000a}

<div class="zz-meta"><span>Код секции <code>0x000A</code></span></div>

Плоскость разделения пространства в BSP. Вложенные секции описывают части геометрии [[RWAtomicSection]] или следующие плоскости разделения.

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | Тип сектора
|  4b  |float | _value_
|  4b  |bool  | _leftIsWorldSector_
|  4b  |bool  | _rightIsWorldSector_
|  4b  |float | _leftValue_
|  4b  |float | _rightValue_

## Возможные вложенные секции {#possible-child-sections}

* [[RWAtomicSection]]
