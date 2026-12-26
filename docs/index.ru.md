---
hide:
  - navigation
  - toc
---

# База знаний ZanZarah {#zanzarah-knowledge-base}

Справочник по движку, форматам файлов и созданию модов для *ZanZarah: The Hidden Portal* (Funatics, 2002).
{ .zz-intro }

<div class="grid cards zz-topics" markdown>

-   :material-puzzle-outline: **[Моддинг](modding/index.md)**

    Как совместить два мода и сохранить прогресс игрока.

-   :material-code-braces: **[Скрипты](internal/Scripts.md)**

    Команды, аргументы и события персонажей.

-   :material-database-outline: **[База данных](resources/FBS/index.md)**

    Номера фей, заклинаний и предметов в таблицах FBS.

-   :material-map-outline: **[Сцены](resources/SCN/index.md)**

    Триггеры, модели, камера и освещение мира.

-   :material-cube-outline: **[Графика](internal/RenderOrder.md)**

    Порядок отрисовки и состояния RenderWare.

-   :material-content-save-outline: **[Сохранения](resources/DAT.md)**

    Состояние сцен, инвентарь и переменные игрока.

</div>

## С чего начать {#start-with-a-question}

| Вопрос | Основная статья | Связанные данные |
| --- | --- | --- |
| Как два мода меняют один предмет? | [Принципы моддинга](modding/index.md) | [Малый бальзам](modding/balm.md) |
| Откуда берутся реплики персонажа? | [Поля NPC](resources/FBS/fb0x05.md) | [Скрипты](internal/Scripts.md) и [записи диалогов](resources/FBS/fb0x06.md) |
| Что происходит после дуэли? | [Команда fight](internal/script%20commands/fight.md) | [Триггеры сцены](resources/SCN/SCN_Trigger.md) |
| Как определить фею, заклинание или предмет? | [CardId](internal/CardId.md) | [База данных](resources/FBS/index.md) и [сохранения](resources/DAT.md) |
| Как игра рисует сцену? | [Секции сцены](resources/SCN/index.md) | [Камера и туман](resources/SCN/SCN_Misc.md), [порядок отрисовки](internal/RenderOrder.md) и [состояния рендера](internal/RenderStates.md) |
| Где находятся модели и анимации? | [Форматы ресурсов](resources/index.md) | [Потоки RenderWare](resources/RWBS/index.md) и [скелетная анимация](resources/SKA.md) |

## Версии и достоверность {#reading-the-evidence}

Одна из целей проекта состоит в том, чтобы собрать сведения для независимой реализации движка. Адреса функций относятся к конкретной сборке игры. При редактировании файлов сохраняйте неизвестные поля. В [исторической сводке](Status.md) указаны возможности первых инструментов проекта.

## Авторы и источники {#credits}

Использованы материалы [The GTA Modding Wiki](http://www.gtamodding.com) и [разработки Дмитрия «kabbi» Кабака](https://github.com/kabbi/zanzarah-tools).
