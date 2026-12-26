# RWMaterial {#rwmaterial-0x0007}

<div class="zz-meta"><span>Код секции <code>0x0007</code></span></div>

Параметры внешнего вида геометрии. Обычно входит в [[RWMaterialList]].

## Формат структуры {#structure-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | _flags_ Не используется
|  4b  | uint | color
|  4b  | uint | Не используется
|  4b  | bool | _isTextured_
|  4b  |float | _ambient_ <br>__optional__ только после 0x30300
|  4b  |float | _specular_ <br>__optional__ только после 0x30300
|  4b  |float | _diffuse_ <br>__optional__ только после 0x30300

## Возможные вложенные секции {#possible-child-sections}

* [[RWTexture]]
* [[RWExtension]]
