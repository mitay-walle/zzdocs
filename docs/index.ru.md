# База знаний ZanZarah {#zanzarah-knowledge-base}

Справочник по форматам файлов и устройству движка *ZanZarah: The Hidden Portal* (Funatics, 2002). Одна из целей проекта состоит в том, чтобы собрать сведения для независимой реализации движка.

## С чего начать {#start-with-a-question}

| Вопрос | Основная статья | Связанные данные |
| --- | --- | --- |
| Откуда берутся реплики персонажа? | [Поля NPC](resources/FBS/fb0x05.md) | [Скрипты](internal/Scripts.md) и [записи диалогов](resources/FBS/fb0x06.md) |
| Что происходит после дуэли? | [Команда fight](internal/script%20commands/fight.md) | [Триггеры сцены](resources/SCN/SCN_Trigger.md) |
| Как определить фею, заклинание или предмет? | [CardId](internal/CardId.md) | [База данных](resources/FBS/index.md) и [сохранения](resources/DAT.md) |
| Как игра рисует сцену? | [Секции сцены](resources/SCN/index.md) | [Камера и туман](resources/SCN/SCN_Misc.md), [порядок отрисовки](internal/RenderOrder.md) и [состояния рендера](internal/RenderStates.md) |
| Где находятся модели и анимации? | [Форматы ресурсов](resources/index.md) | [Потоки RenderWare](resources/RWBS/index.md) и [скелетная анимация](resources/SKA.md) |

## Версии и достоверность {#reading-the-evidence}

Адреса функций относятся к конкретной сборке игры. При редактировании файлов сохраняйте неизвестные поля. В [исторической сводке](Status.md) указаны возможности первых инструментов проекта.

## Авторы и источники {#credits}

Использованы материалы [The GTA Modding Wiki](http://www.gtamodding.com) и [разработки Дмитрия «kabbi» Кабака](https://github.com/kabbi/zanzarah-tools).
