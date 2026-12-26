# RWSkinPLG {#rwskinplg-0x0116}

<div class="zz-meta"><span>Код секции <code>0x0116</code></span></div>

Связи костей скелета с вершинами меша. Обычно входит в [[RWExtension]] объекта [[RWAtomic]]. Форматы из [GTA Modding](http://www.gtamodding.com/wiki/Skin_PLG_(RW_Section)) и [парсера kabbi](https://github.com/kabbi/zanzarah-tools/blob/master/dff-parser.coffee#L288) несовместимы. Ниже приведён вариант kabbi.

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | костный счет
|  4b  | uint | счетчик вершин
| 4x1b |uint[]| _vertexIndices_ (1 набор на вершину)
| 4x4b |плавать[ ]| _vertexWeights_ (1 набор на вершину)
|      |Кость[ ]| _bones_

### Bone {#bone}
| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | _i1_
|  4b  | uint | _idx_
|  4b  | BoneFlags | костяные флаги |
| 12b  |Vector| _right_
|  4b  | uint | Не используется
| 12b  |Vector| _up_
|  4b  | uint | Не используется
| 12b  |Vector| _at_
|  4b  | uint | Не используется
| 12b  |Vector| _pos_
|  4b  | uint | Не используется

### Кости флаги {#bone-flags}

| Флаг-бит | Описание  |
|:--------:|:-------------|
|     0    | Бездетный |
|     1    | У него есть еще один брат |
|     3    | Назначение неизвестно  |
