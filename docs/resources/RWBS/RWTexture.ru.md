# RWTexture {#rwtexture-0x0006}

<div class="zz-meta"><span>Код секции <code>0x0006</code></span></div>

Входит в [[RWMaterial]]. Одна или две секции [[RWString]] задают имена файлов цветовой текстуры и альфа-канала.

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  1b  | enum | _filterMode_ (см. ниже)
| 4bit | enum | Режим адресации U (см. ниже)
| 4bit | enum | V режим адресации (см. ниже)
|15bit | uint | Не используется

### _filterMode_enum {#filtermode-enum}
| Имя             | ценность    |
|------------------|----------|
| NAFilterMode     | 0
| Nearest          | 1
| Linear           | 2
| MipNearest       | 3
| MipLinear        | 4
| LinearMipNearest | 5
| LinearMipLinear  | 6

### Режим адресации U/V {#uv-addressing-mode}
| Имя             | ценность    |
|------------------|----------|
| NATextureAddresss| 0
| Wrap             | 1
| Mirror           | 2
| Clamp            | 3
| Border           | 4

## Возможные вложенные секции {#possible-child-sections}

* [[RWString]]
* [[RWExtension]]
