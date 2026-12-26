# RWPlaneSection (0x000A) {#rwplanesection-0x000a}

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
