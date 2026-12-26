# Вылеты игры {#crashes}

Сверьте действие игрока с [журналом команд](logging.md#commands) и отчётом за тот же запуск. Адреса ниже относятся к Steam `743506`. По одному адресу причину определить нельзя.

[Отчёт о вылете](../assets/Crash-session.txt){ download } · [Разбор журнала этого сеанса](logging.md#session)

## Дуэль и диалоги {#scripts}

**Вылет при отступлении (`ZZ001`).** Дуэль началась из диалога с NPC в точке типа `3`. В журнале перед вылетом есть `retreat trigger=-1`. Камера отступления не получила точку в мире.

1. В [Studio](studio.md) откройте [`fight`](../internal/script%20commands/fight.md) и проверьте арену в первом аргументе.
2. Выберите арену без зоны выхода `Escape` (тип `45`). При автовыборе `-1` проверьте все возможные арены. Второй аргумент задаёт число противников.

<details markdown="1">
<summary>Пример лога отступления</summary>

~~~text
ZanCommands.log
2026-01-01T12:00:00.008Z 123 ABCD1234 9 fight.23.0
2026-01-01T12:00:12.009Z 123 retreat trigger=-1
~~~

</details>

**Вылет после финала (`ZZ002`).** Команда `endGame` сбрасывает ссылку на NPC. Если тот же скрипт продолжает диалог и ждёт ввода, возможен сбой по адресу `0x464DF9`. Поставьте `exit` сразу после `endGame`, если дальше идут команды. В конце скрипта достаточно `endGame`.

<details markdown="1">
<summary>Пример лога после финала</summary>

~~~text
ZanCommands.log
2026-01-01T12:00:00.008Z 123 ABCD1234 9 endGame
2026-01-01T12:00:00.009Z 123 ABCD1234 10 say.6D341F95.0

Trace_0.log
zanthp.exe caused a EXCEPTION_ACCESS_VIOLATION in module zanthp.exe at 0023:00464DF9
~~~

</details>

## Инвентарь и мир {#data}

| Когда вылетает | Что проверить | Как исправить |
|---|---|---|
| При наведении на [заклинание](../resources/FBS/fb0x03.md) | Индексы подсказки в записи заклинания | Для урона и зарядки используйте `0–4`, для маны `0–5`. |
| При появлении предмета в мире | После `createDynamicItems` произошёл сбой `0x4E6143`. Проверьте наличие `ITMnnn.DFF` в `Resources/Models/Models/` | Выберите шаблон со статической моделью или [выдайте предмет напрямую](../internal/script%20commands/givePlayerCards.md). |
| При загрузке сохранения после подбора | Сохранённое действие типа `1` указывает на модель без поведения подбора | Для новой записи `Models_v3` задайте `pickupFrom` по образцу той же модели с поведением `1001`. Сверьте итоговые номера модели и поведения. |

<details markdown="1">
<summary>Пример лога при появлении предмета</summary>

~~~text
ZanCommands.log
2026-01-01T12:00:00.008Z 123 ABCD1234 9 createDynamicItems.120.1.-1

Trace_0.log
zanthp.exe caused a EXCEPTION_ACCESS_VIOLATION in module zanthp.exe at 0023:004E6143
~~~

</details>

## Номера триггеров {#triggers}

При сбое `0x5869D7` проверьте [триггеры загруженной сцены](../resources/SCN/SCN_Trigger.md). В оригинале доступны номера `0–99`, с расширенной таблицей до `511` включительно. Проверьте также ссылки из скриптов после объединения модов.

Проверяйте исправление на копии сохранения.

<details markdown="1">
<summary>Пример лога сбоя триггера</summary>

~~~text
Trace_0.log
zanthp.exe caused a EXCEPTION_ACCESS_VIOLATION in module zanthp.exe at 0023:005869D7
~~~

</details>
