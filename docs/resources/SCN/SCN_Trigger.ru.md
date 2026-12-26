# Триггеры {#triggers}

Области сцены и действия, которые игра связывает с ними.

## Формат {#format}

Секция представляет собой массив триггерных структур.

| Размер | Тип  | Описание |
|------|-------|-------------|
|  4B  | uint  | Индекс |
|  4B  | enum  | [Тип коллайдера](#collider-type) |
|  4B  | uint  | флаг, если направление должно быть нормализовано; |
| 12B  | Vec3f | direction |
|  4B  | enum  | [Тип триггера](#trigger-type) |
|  4B  | uint  | специфичный для типа триггера параметр |
|  4B  | uint  | специфичный для типа триггера параметр |
|  4B  | uint  | специфичный для типа триггера параметр |
|  4B  | uint  | специфичный для типа триггера параметр |
|      |zstring| В основном пустая и неиспользуемая струна. |
| 12B  | Vec3f | position |
| 12B  | Vec3f | Тип коллайдера == Размер коробки |
|  4B  | float | Тип коллайдера == радиус Сферы |

### Тип коллайдера {#collider-type}

| Значение | Описание |
|:-----:|-------------|
|   0   | Box         |
|   1   | Sphere      |
|   2   | Point       |

Обратите внимание, что внутри есть больше типов коллайдеров, но это те, которые используются в игре.

### Тип триггера {#trigger-type}

| Значение |        Имя        | Описание |
|:-----:|--------------------|-------------|
|   0   | Doorway            | Используется как вход/выход из сцены, [См. подробную страницу](../../internal/Triggers.md#doorway) |
|   1   | SingleplayerStartpoint | [См. подробную страницу](../../internal/Triggers.md#singleplayerstartpoint) |
|   2   | MultiplayerStartpoint  |  |
|   3   | NpcStartpoint      |  |
|   4   | CameraPosition     | используемый [scripts](../../internal/Scripts.md) Чтобы изменить вид камеры, [См. подробную страницу](../../internal/Triggers.md#cameraposition) |
|   5   | Waypoint           | Используется для NPC, [См. подробную страницу](../../internal/Triggers.md#waypoints) |
|   6   | StartDuel          | Используется только внутри |
|   7   | LeaveDuel          | Используется только внутри |
|   8   | NpcAttackPosition  | Используется в основном для диких фей, [См. подробную страницу](../../internal/Triggers.md#npcattackposition) |
|   9   | FlyArea            | Используется только внутри |
|  10   | KillPlayer         |  |
|  11   | SetCameraView      | Используется только внутри |
|  12   | SavePoint          | Используется только внутри |
|  13   | SwampMarker        |  |
|  14   | RiverMarker        |  |
|  15   | PlayVideo          | Используется только внутри |
|  16   | _Elevator_         | В самом деле, в исполняемом файле он называется телепортатором. |
|  17   | GettingACard       | Используется только внутри |
|  18   | Sign               |  |
|  19   | GettingPixie       | Используется только внутри |
|  20   | UsingPipe          | Используется только внутри |
|  21   | DancePlatform      | Используется только внутри |
|  22   | LeaveDancePlatform | Используется только внутри |
|  23   | RemoveStoneBlocker | Используется только внутри |
|  24   | RemovePlantBlocker | Используется только внутри |
|  25   | EventCamera        | Этот триггер используется выполнимым для установки камеры на определенные события, такие как удаление блокировщиков камня / растения. [CreatePlatforms](../../internal/Triggers.md#createplatforms-createitems)и т.д. |
|  26   | Platform           | [См. подробную страницу](../../internal/Triggers.md#platform) |
|  27   | CreatePlatforms    | [См. подробную страницу](../../internal/Triggers.md#createplatforms-createitems) |
|  28   | ShadowLight        |  |
|  29   | CreateItems        | [См. подробную страницу](../../internal/Triggers.md#createplatforms-createitems) |
|  30   | Item               | [См. подробную страницу](../../internal/Triggers.md#item) |
|  31   | Shrink             | Используется только внутри |
|  32   | WizformMarker      | Используется только внутри |
|  -/-  | RemoveLock         | Это имя находится в исполняемом файле, но оно смешивается с остальными типами. |
|  33   | IndoorCamera       | Используется только внутри |
|  34   | LensFlare          | Используется только внутри |
|  35   | FogModifier        |  |
|  36   | OpenMagicWaypoints | Используется только внутри |
|  37   | _RuneTarget_       | не оригинальное имя, которое использовалось для размещения Эми после телепортации с руной, *ii1* 0 или 1000, что означает неизвестный |
|  38   | Unused38           | Имя отсутствует в исполняемом |
|  39   | Animal             | [См. подробную страницу](../../internal/Triggers.md#animal) |
|  40   | AnimalWaypoint     | [См. подробную страницу](../../internal/Triggers.md#waypoints) |
|  41   | SceneOpening       | Используется только внутри |
|  42   | CollectionWizform  | Используется в Лондоне для размещения неиспользованных фей. |
|  43   | ElementalLock      |  |
|  44   | ItemGenerator      |  |
|  45   | Escape             | [Отступление дуэли](../../internal/script%20commands/fight.md#retreat) |
|  46   | Jumper             | Используется для размещения полей воздушного прыжка, число эффекта еще не известно |
|  47   | RefreshMana        | Используется только внутри |
|  48   | StartSubgame       | Используется только внутри |
|  49   | TemporaryNpc       |  |
|  50   | EffectBeam         |  |
|  51   | MultiplayerObserverPosition |  |
|  52   | MultiplayerHealingPool      |  |
|  53   | MultiplayerManaPool         |  |
|  54   | Ceiling            | Используется в сценах арены для ограничения высоты полета |
|  55   | HealAllWizforms    |  |
