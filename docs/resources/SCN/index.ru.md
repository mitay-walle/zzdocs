# Сцены SCN {#basic-information}

В сценах задаются игровые объекты и правила мира, включая арены дуэлей, где игрок управляет феей. Геометрия хранится в [BSP](../BSP.md) и [DFF](../DFF.md).

## Общий формат {#general-format}

Каждая секция встречается не более одного раза. Имя секции хранится в строке `zstring` в квадратных скобках. Размер зависит от содержимого. Файл начинается с пустой секции `Scenefile` и заканчивается секцией `EOS`. Массивы объектов обычно начинаются с 32-битного беззнакового счётчика.

## Секции {#sections}

| Секция | Содержимое |
| --- | --- |
| [Version](../../internal/ZZVersion.md) | Версия сборки, дата, автор и регион |
| [Misc](SCN_Misc.md) | Пути, освещение, камера и туман |
| [WaypointSystem](SCN_WaypointSystem.md) | Путевые точки |
| [Dataset](SCN_Dataset.md) | Идентификатор и название сцены |
| SceneOrigin | Вектор к центру мира |
| [Backdrop](SCN_Backdrop.md) | Фон |
| [Lights](SCN_Light.md) | Источники света |
| [FOModels <br/> FOModels_v2 <br/> FOModels_v3 <br/> FOModels_v4](SCN_FOModel.md) | Второстепенные модели |
| [Models <br/> Models_v2 <br/> Models_v3 <br/> Models_v4](SCN_Model.md) | Основные модели |
| [DynamicModels](SCN_DynamicModel.md) | Динамические модели |
| [Triggers](SCN_Trigger.md) | Триггеры |
| [Samples <br/> 2DSamples_v2](SCN_Sample.md) | Двумерные звуки |
| [3DSamples_v2](SCN_3DSample.md) | Трёхмерные звуки |
| [Effects <br/> Effects_v2](SCN_Effect.md) | Эффекты |
| [VertexModifiers](SCN_VertexModifier.md) | Модификаторы вершин |
| [TextureProperties](SCN_TextureProperty.md) | Звуки шагов на разных поверхностях |
| [Behaviors](SCN_Behavior.md) | Поведение объектов |
| [Scene](SCN_Scene.md) | Данные объектов сцены |
| SoundProvider | Неиспользуемый 32-битный параметр звуковой системы |
| [AmbientSound](SCN_AmbientSound.md) | Фоновые звуки |
| [Music](SCN_Music.md) | Музыка |
