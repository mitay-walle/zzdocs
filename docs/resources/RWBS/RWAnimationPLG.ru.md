# RWAnimationPLG {#rwanimationplg-0x0108}

<div class="zz-meta"><span>Код секции <code>0x0108</code></span></div>

Назначение секции исследовано частично. Она встречается внутри [[RWClump]] и в расширениях [[RWExtension]] списка [[RWFrameList]].

## Формат данных {#data-format}

| Размер | Тип | Описание |
|------|------|-------------|
| 4b   | int  | _i1_
| 4b   | bool | optional<br>Определяет, хранятся ли следующие предметы.
| 4b   | uint | _ii1_
| 4b   | uint | _items1_
| 4b   | uint | Количество _items2_
|      | AnimData[] | _items1_
|      | AnimData[] | _items2_

### AnimData {#animdata}
| Размер | Тип | Описание |
|------|------|-------------|
|      |zstring| _name_
| 4b   |enum  | В настоящее время только __Type1__ or __Type2__<br>Определяет тип _innerItems1_
| 4b   | uint | _innerItems1_
| 4b   | uint | _innerItems2_
|      | Внутренние предметы1[ ] | _innerItems1_
|      | Внутренние предметы2[ ] | _innerItems2_

### InnerItems1 {#inneritems1}
| Размер | Тип | Описание |
|------|------|-------------|
| 4b   |float | _f1_
| 4b   |float | _f2_
| 4b   |float | _f3_
| 4b   |float | _f4_<br>Только если _тип_ __Type2__

### InnerItems2 {#inneritems2}
| Размер | Тип | Описание |
|------|------|-------------|
| 4b   | uint | _i1_
| 4b   | uint | _i2_
| 4b   |float | _f_
