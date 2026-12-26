# RWBinMeshPLG {#rwbinmeshplg-0x050e}

<div class="zz-meta"><span>Код секции <code>0x050E</code></span></div>

Расширение [[RWGeometry]] или [[RWAtomicSection]] внутри [[RWExtension]]. В версии ZanZarah для DirectX индексы занимают 32 бита. Вариант RenderWare для OpenGL использует 16 бит.

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | enum | __TriList__ (0) или __TriStrip__ (1)
|  4b  | uint | Подсчет суб-мешей
|  4b  | uint | Общий подсчет индексов
|      | Меш [] | подсистема

### Mesh {#mesh}
| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | подсчет индексов
|  4b  | uint | Индекс материала (геометрия/мировой список материалов)
|  4b  | uint[] | indices
