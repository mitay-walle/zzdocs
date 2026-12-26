# Поведение триггеров {#trigger-behaviors}

## Doorway {#doorway}

Три параметра задают ID текущей двери, ID двери назначения и ID целевой сцены.

## SingleplayerStartpoint {#singleplayerstartpoint}

При телепортации через консоль Эми появляется в этой точке. Для обычных переходов используется [Doorway](#doorway). Роль этих точек на аренах точно не установлена.

## NpcAttackPosition {#npcattackposition}

Чаще всего задаёт нападение дикой феи. Такой триггер также встречается у феи, предупреждающей об опасности, и у эльфа, предлагающего бой.

1. [UID персонажа](../resources/FBS/fb0x05.md). Для диких фей часто используется служебная запись, а [скрипты](Scripts.md#default-scripts) создаются во время игры.
2. Предположительно условие активации. Известны значения 0, 1, 2, 3 и 50. При 0 и 2 используется процент из ii3.
3. Вероятность нападения в процентах.
4. Индекс группы фей.

| Idx | Феи                    |
|:---:|----------------------------|
|  0  | Worgot, Blumella           |
|  1  | Corgot, Lana               |
|  2  | Tinefol, Viteria, Silia    |
|  3  | Pfoe, Tinefol              |
|  4  | Abery, Corgot              |
|  5  | Worgot, Abnobery           |
|  6  | Abery, Silia               |
|  7  | Cera                       |
|  8  | Goop, Cera                 |
|  9  | Goop, Tadana               |
| 10  | 2x Tadana, Amnis, Ceramnis |
| 11  | Vesbat                     |
| 12  | Jumjum, Vesbat             |
| 13  | Gremor, Stobat             |
| 14  | Grem, Jumjum               |
| 15  | Mencre, Mensec             |
| 16  | Mencre, Mentaur            |
| 17  | Mencre, Mentaur            |
| 18  | 2x Beltaur, Mencre         |
| 19  | Airia, Luria               |
| 20  | Gorael, Sirael             |
| 21  | Sirella, Sirael            |
| 22  | Dracwin                    |
| 23  | 2x Pix, Ferix              |
| 24  | Feez, Greez                |
| 25  | Greezloc, Glacess          |
| 26  | Rasrow, Skelbo             |
| 27  | Rasrow, Skelbo             |
| 28  | Rasrow, Akritar, Manox     |
| 29  | Manox, Turnox, Violectra   |
| 30  | Minari                     |
| 31  | Minari                     |
| 32  | Minari, Megari, Violectra  |
| 33  | 2x Lighane, Driane, Darbue |

## CameraPosition {#cameraposition}

Единственный параметр задаёт ID точки для команды [setCamera](script%20commands/setCamera.md).

## Waypoints {#waypoints}

Обычные точки предназначены для NPC, а AnimalWaypoint для животных. Две точки соединяются, если совпадают их тип и группа `ii2`, а расстояние не превышает семи единиц. Первый параметр предположительно задаёт ID для скрипта. Ненулевой `ii3` указывает, что NPC выбрал точку целью.

## Animal {#animal}

Параметр `ii1` определяет [вид животного](Animals.md). Значения `ii2` и `ii3` зависят от вида.

## Platform {#platform}

Точка для [CreatePlatforms](#createplatforms-createitems). Модель всегда `g_plt00h`. Параметр `ii1` задаёт движение.

| Код | Поведение |
| --- | --- |
| 0 | MagicBridgeStatic, неподвижная платформа |
| 1 | MagicBridge0, не используется |
| 2 | MagicBridge1 |
| 3 | MagicBridge2 |

## CreatePlatforms и CreateItems {#createplatforms-createitems}

При касании триггера игроком появляются [платформы](#platform) или [предметы](#item). Если есть EventCamera, игра переключает камеру. Каждый объект сопровождается эффектом 4022. Эффект самой точки активации неизвестен.

Первый объект появляется через 1,3 секунды, следующие с интервалом 0,3 секунды в порядке, обратном записи в файле сцены.

## Item {#item}

Для [CreateItems](#createplatforms-createitems) задаёт место и ID предмета (`ii1`). Монеты и кристаллы используют `GenBehavior_EFF0`, остальные предметы используют `GenBehavior`.
