# RWFrameList {#rwframelist-0x000e}

<div class="zz-meta"><span>Код секции <code>0x000E</code></span></div>

Список фреймов (узлов сцены). В исходном описании отмечена связь с [[RWAtomic]].

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | количество кадров
|      |Каркас[ ]| frames

### Frame {#frame}
| Размер | Тип | Описание |
|------|------|-------------|
| 36b  |Mat3x3| вращательная матрица
| 12b  |Vector| position
|  4b  | uint | родительская рамка
|  4b  | uint | Флаги построения матриц, не используются

## Возможные вложенные секции {#possible-child-sections}

* [[RWExtension]]
    * [[RWAnimationPLG]]
