# DAT {#dat}
Файл сохранения DAT содержит состояние сцен, инвентарь игрока и [глобальные переменные](../internal/GlobalVars.md).
Файлы одного слота и [восстановление данных модов](../modding/saves.md#recovery).

## Формат данных {#data-format}

| Размер | Тип | Раздел | Описание |
|------|------|-----------|-------------|
|      |[ZZVersion](../internal/ZZVersion.md)| Заголовок | Версия сохранения, совместимая с версией игры. |
|      |zstring| Заголовок   | Имя игрока |
|  4B  | uint | Location  | Размер блока положения, 8 байт |
|  4B  | uint | Location  | ID сцены    |
|  4B  | uint | Location  | ID входного триггера |
|  4B  | uint | GameState | Количество сцен с сохранёнными изменениями |
|      |[GameStateScene[]](#gamestatescene)| GameState | Данные сцены |
|  4B  | uint | Inventory | Число записей инвентаря |
|      |[InventoryCard[]](#inventorycard)| Inventory | Записи инвентаря |
|  4B  | uint | PixieCount | Количество пикси у игрока |
|  4B  | uint | PixieCount | Общее количество пикси, пойманных игроком |
|  4B  | uint | GlobalVars | Количество глобальных переменных (всегда 49) |
|      |[GlobalVar[]](../internal/GlobalVars.md#internal-workings)| GlobalVars | Глобальные переменные |
|  4B  | uint | SwitchGameMinTries | Минимальное количество попыток для игры переключателя |

## GameStateScene {#gamestatescene}

| Размер | Тип | Описание |
|------|------|-------------|
|      |zstring| Название сцены |
|  4B  | uint | Модификатор GameState имеет значение для этой сцены |
|      |[GameStateMod](#gamestatemod)[]| Модификаторы GameState |

## GameStateMod {#gamestatemod}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | enum | [Тип изменения](#gamestatemodtype) |
|      |      | Данные [выбранного типа](#gamestatemodtype) |

## GameStateModType {#gamestatemodtype}

| Значение | Описание |
|:-----:|-------------|
|   0   | [DisableAttackTrigger](#gsmoddisableattacktrigger) |
|   1   | [RemoveItem](#gsmodremoveitem) |
|   2   | [ChangeNpcState](#gsmodchangenpcstate) |
|   3   | [DisableTrigger](#gsmoddisabletrigger) |
|   4   | [RemoveSimpleModel](#gsmodremovesimplemodel) |
|   5   | [SetTrigger](#gsmodsettrigger) |
|   6   | [SetNpcModifier](#gsmodsetnpcmodifier) |

## GSModDisableAttackTrigger {#gsmoddisableattacktrigger}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *triggerId*   |

## GSModRemoveItem {#gsmodremoveitem}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *modelId*     |

## GSModChangeNpcState {#gsmodchangenpcstate}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *triggerId* |
|  4B  | uint | *databaseId* - Это [fb0x05](./FBS/fb0x05.md) UID из NPC Чтобы измениться в |

## GSModDisableTrigger {#gsmoddisabletrigger}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *triggerId* |

## GSModRemoveSimpleModel {#gsmodremovesimplemodel}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *modelId*   |

## GSModSetTrigger {#gsmodsettrigger}

| Размер | Тип |  Описание  |
|------|------|---------------|
|  4B  | uint | *triggerId*   |
|  4B  | uint | *ii1* - Триггерные параметры |
|  4B  | uint | *ii2* Если один из них -1 |
|  4B  | uint | *ii3* - этот указанный параметр не установлен |
|  4B  | uint | *ii4*         |

## GSModSetNpcModifier {#gsmodsetnpcmodifier}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *triggerId*   |
|  4B  | uint | *value* - На самом деле просто устанавливает триггеры ii2 парам |

## InventoryCard {#inventorycard}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  |[CardId](../internal/CardId.md)| CardId, таким образом, также кодирует тип |
| 4B | uint | *atIdx* задаёт индекс экземпляра в инвентаре |
| 4B | uint | *dbUID* указывает на запись [феи](FBS/fb0x01.md), [заклинания](FBS/fb0x03.md) или [предмета](FBS/fb0x04.md) |
|  4B  | uint | *amount*    |
|  1B  | bool | *isUsed*    |
|      |      | Конкретные данные InventoryCard |

## InventoryItem {#inventoryitem}
Элементы не имеют дополнительной информации

## InventorySlot {#inventoryslot}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *usageCount* - Сколько раз это заклинание использовалось |
|  4B  | uint | *curMana*   |

## InventoryFairy {#inventoryfairy}

| Размер | Тип | Описание |
|------|------|-------------|
|  4B  | uint | *changeCountLevel* - Число повышений уровня феи |
|  4B  | uint | *level*     |
|  4B  | uint | Назначение неизвестно |
|  4B  | uint | Назначение неизвестно |
|  4B  | uint | *changeCountXP* - Сколько раз эта фея получала XP |
|  4B  | uint | *curXP*     |
| 12B  |[SpellReq](#spellreq)[4]| Текущие требования к заклинанию |
| 16B  |uint[4]| Индексы заклинаний (в инвентаре игрока) |
|  4B  | uint | Место феи в команде игрока |
|  4B  | uint | *statusEffect* |
| 20B  |uint[5]| Назначение неизвестно |
|  4B  | uint | Текущее здоровье |
|      |zstring| *name*     |

## SpellReq {#spellreq}

| Размер | Тип | Описание |
|------|------|-------------|
|  1B  | enum | *class1* - См. [Классы](../internal/Classes.md) |
|  1B  | enum | *class2* - См. [Классы](../internal/Classes.md) |
|  1B  | enum | *class3* - См. [Классы](../internal/Classes.md) |
