# Язык скриптов {#script-language}

## Общие сведения {#general-information}

В базе есть пять [полей событий NPC](../resources/FBS/fb0x05.md) и одно [поле применения предмета](../resources/FBS/fb0x04.md). В исполняемом файле также есть [встроенные скрипты](#default-scripts).

## Формат {#general-format}

На каждой строке записана одна команда. Первый символ обозначает операцию. Аргументы отделяются точками. Обычно это десятичные числа или шестнадцатеричные UID. В [таблице команд](#commands) приведены краткие и полные имена.

~~~text
!.6D341F95.0
#
~~~

В примере [say](script%20commands/say.md) получает [UID реплики](../resources/FBS/fb0x06.md), затем `waitForUser` ждёт ввода игрока. Текст реплики хранится отдельно.

В Steam 743506 обработчик по адресу `0x48EE7B` читает первый байт до первой точки. В строке `#&.1006` сработает только ожидание. Для [смены камеры](script%20commands/setCamera.md) вынесите `&.1006` на отдельную строку.

## Команды {#commands}

| Код команды | Имя | Аргументы | Остановка | Действие |
| :---: | --- | :---: | :---: | --- |
| <code>!</code> | [`say`](script%20commands/say.md) | 2 | Нет | Вывести реплику |
| <code>C</code> | `setModel` | 1 | Нет | Имя [модели](../resources/AED.md) |
| <code>&quot;</code> | `choice` | 2 | Нет | Добавить вариант ответа |
| <code>#</code> | `waitForUser` | 0 | Да | Дождаться ввода |
| <code>$</code> | `label` | 1 | Нет | Номер метки для перехода |
| <code>&amp;</code> | [`setCamera`](script%20commands/setCamera.md) | 1 | Нет | Изменить положение камеры |
| <code>%</code> | `exit` | 0 | Да | Завершить скрипт |
| <code>&#x27;</code> | [`wizform`](script%20commands/wizform.md) | 3 | Нет | Добавить фею в команду |
| <code>(</code> | [`spell`](script%20commands/spell.md) | 3 | Нет | Назначить заклинание |
| <code>8</code> | `else` | 0 | Нет | [Ветвление](#control-flow) |
| <code>)</code> | `changeWaypoint` | 2 | Да | Сменить путевую точку |
| <code>*</code> | [`fight`](script%20commands/fight.md) | 2 | Да | Начать дуэль |
| <code>+</code> | [`lookAtPlayer`](script%20commands/lookAtPlayer.md) | 2 | Да | Повернуться к игроку |
| <code>,</code> | `changeDatabase` | 1 | Нет | Навсегда заменить запись NPC по UID из fb0x05 |
| <code>-</code> | [`removeNpc`](script%20commands/removeNpc.md) | 0 | Нет | Удалить текущего NPC |
| <code>.</code> | `catchWizform` | 0 | Да | Поймать фею |
| <code>0</code> | `killPlayer` | 0 | Да | Завершить бой поражением игрока |
| <code>5</code> | `tradingCurrency` | 1 | Нет | Валюта магазина, [числовой UID предмета](../resources/FBS/fb0x04.md#order) |
| <code>2</code> | `tradingItem` | 2 | Нет | Цена и [числовой UID предмета](../resources/FBS/fb0x04.md#order) |
| <code>3</code> | `tradingSpell` | 2 | Нет | Цена и [числовой UID заклинания](../resources/FBS/fb0x03.md#order) |
| <code>4</code> | `tradingWizform` | 2 | Нет | Цена и [числовой UID феи](../resources/FBS/fb0x01.md#order) |
| <code>1</code> | [`givePlayerCards`](script%20commands/givePlayerCards.md) | 3 | Нет | Выдать предмет, заклинание или фею |
| <code>B</code> | [`setupGambling`](script%20commands/setupGambling.md) | 3 | Нет | Добавить варианты выигрыша |
| <code>6</code> | [`ifPlayerHasCards`](script%20commands/ifPlayerHasCards.md) | 3 | Нет | Проверить инвентарь или команду |
| <code>@</code> | [`ifPlayerHasSpecials`](script%20commands/ifPlayerHasSpecials.md) | 2 | Нет | Проверить особое условие |
| <code>=</code> | `ifTriggerIsActive` | 1 | Нет | Проверить активность триггера |
| <code>9</code> | [`removePlayerCards`](script%20commands/removePlayerCards.md) | 3 | Нет | Удалить из инвентаря |
| <code>:</code> | `moveSystem` | 2 | Да | Задать режим движения |
| <code>?</code> | `movementSpeed` | 1 | Нет | Скорость равна аргументу, делённому на 10 |
| <code>;</code> | [`modifyWizform`](script%20commands/modifyWizform.md) | 2 | Нет | Изменить выбранную фею |
| <code>&lt;</code> | `lockUserInput` | 1 | Нет | Управлять блокировкой ввода |
| <code>&gt;</code> | `modifyTrigger` | 3 | Нет | Изменить триггер |
| <code>A</code> | `playAnimation` | 2 | Да | Проиграть анимацию |
| <code>D</code> | `ifIsWizform` | 1 | Нет | Проверить вид феи |
| <code>E</code> | `startPrelude` | 0 | Да | Начать вступление |
| <code>F</code> | `npcWizFormEscapes` | 0 | Да | Дать фее NPC сбежать |
| <code>G</code> | `dance` | 1 | Нет | Танец |
| <code>H</code> | `setGlobal` | 2 | Нет | Задать глобальную переменную |
| <code>I</code> | `beginIf_global` | 2 | Нет | Проверить глобальную переменную |
| <code>J</code> | `talk` | 2 | Нет | Начать разговор |
| <code>K</code> | `goto` | 1 | Нет | Перейти к метке |
| <code>L</code> | `gotoRandomLabel` | 2 | Нет | Выбрать случайную метку |
| <code>M</code> | `ask` | 3 | Нет | Задать вопрос |
| <code>N</code> | `chafferWizForms` | 3 | Нет | Торговаться об обмене фей |
| <code>O</code> | `setNpcType` | 1 | Нет | Задать тип NPC |
| <code>P</code> | `deployNpcAtTrigger` | 2 | Нет | Переместить персонажа к триггеру |
| <code>Q</code> | `delay` | 1 | Да | Выдержать паузу |
| <code>R</code> | `gotoLabelByRandom` | 2 | Нет | Выбрать ветвь случайно |
| <code>S</code> | `ifCloseToWaypoint` | 1 | Нет | Проверить близость путевой точки |
| <code>T</code> | `removeWizForms` | 0 | Нет | Убрать фей |
| <code>U</code> | `ifNpcModifierHasValue` | 1 | Нет | Проверить модификатор NPC |
| <code>V</code> | `setNpcModifier` | 3 | Нет | Задать модификатор NPC |
| <code>W</code> | `defaultWizForm` | 3 | Нет | Выбрать фею из группы |
| <code>X</code> | `idle` | 0 | Да | Перейти в состояние покоя |
| <code>Y</code> | `ifPlayerIsClose` | 1 | Нет | Проверить близость игрока |
| <code>Z</code> | `ifNumberOfNpcsIs` | 2 | Нет | Проверить количество NPC |
| <code>[</code> | `startEffect` | 2 | Нет | Запустить эффект |
| <code>&#92;</code> | `setTalkLabels` | 3 | Нет | Задать метки диалога |
| <code>]</code> | `setCollision` | 1 | Нет | Настроить столкновения |
| <code>^</code> | `tradeWizform` | 1 | Нет | Обменять фею |
| <code>_</code> | `createDynamicItems` | 3 | Нет | Создать динамические предметы |
| <code>&#96;</code> | `playVideo` | 1 | Да | Воспроизвести видео |
| <code>a</code> | `removeNpcAtTrigger` | 1 | Нет | Удалить NPC в точке триггера |
| <code>b</code> | `revive` | 0 | Нет | Воскресить |
| <code>c</code> | `lookAtTrigger` | 2 | Нет | Повернуться к триггеру |
| <code>d</code> | `ifTriggerIsEnabled` | 1 | Нет | Проверить, включён ли триггер |
| <code>e</code> | `playSound` | 1 | Нет | Воспроизвести звук |
| <code>f</code> | `playInArena` | 2 | Да | Перейти к бою на арене |
| <code>g</code> | `startActorEffect` | 1 | Нет | Запустить эффект персонажа |
| <code>h</code> | `endActorEffect` | 0 | Нет | Остановить эффект персонажа |
| <code>i</code> | `createSceneObjects` | 1 | Да | Создать объекты сцены |
| <code>j</code> | `evolveWizForm` | 1 | Нет | Выполнить эволюцию феи |
| <code>k</code> | `removeBehavior` | 1 | Нет | Удалить поведение. В Studio используется имя `removeBehaviour` |
| <code>l</code> | `unlockDoor` | 2 | Нет | Открыть замок двери |
| <code>m</code> | `endGame` | 0 | Нет | Завершить игру |
| <code>n</code> | `defaultDeck` | 3 | Нет | Сформировать стандартную команду |
| <code>o</code> | `subGame` | 3 | Нет | Начать мини-игру |
| <code>p</code> | `modifyEffect` | 3 | Нет | Изменить эффект |
| <code>q</code> | `playPlayerAnimation` | 2 | Нет | Проиграть анимацию игрока |
| <code>s</code> | `playAmyVoice` | 1 | Нет | Воспроизвести голос Эми |
| <code>r</code> | `createDynamicModel` | 3 | Нет | Создать динамическую модель |
| <code>t</code> | `deploySound` | 2 | Нет | Разместить источник звука |
| <code>u</code> | `givePlayerPresent` | 1 | Нет | Вручить игроку подарок |
| <code>7</code> | `endIf` | 0 | Нет | Завершить условный блок |

## NPC и триггеры в Steam 743506 {#placement}

| Команда | Как выбрать цель |
|---|---|
| `deployNpcAtTrigger.slot.actor` | Перемещает существующего персонажа. `0` обозначает говорящего, `1` Эми, UID другого NPC. Цель перемещения пропускает триггеры типов 3 и 8. |
| `removeNpcAtTrigger.slot` | Номер точки появления NPC. Повторное удаление отсутствующего персонажа может вызвать вылет. |
| `changeWaypoint` | Для движения к точке укажите первый параметр триггера типа 5. Значение `-1` ведёт к Эми. |
| `ifNumberOfNpcsIs.count.uid` | Считает активные триггеры типов 3 и 8 с заданным UID персонажа в текущей сцене. `0` проверяет отсутствие. |
| `modifyTrigger.mode.scene.slot` | Режим `0` сохраняет изменение для указанной сцены. Режим `1` работает в текущей сцене и игнорирует `scene`. |
| `createDynamicItems.item.quantity.slot` | Номер предмета, количество и номер триггера. `-1` в последнем аргументе означает позицию NPC. |
| `startEffect.kind.slot` | Типы `0–3` выбирают `e4015`, `e4017`, `e4006` и `e3002` соответственно. `-1` во втором аргументе означает текущего NPC. |

`slot` обозначает назначенный номер триггера в сцене. Для добавленных точек используйте [ссылки на триггеры мода](../modding/scenes.md#links).

## Порядок выполнения {#control-flow}

Команда может приостановить скрипт до следующего события. По адресу `0x48F211` можно наблюдать уже распознанную команду до её выполнения. Такая запись не гарантирует, что действие завершилось.

В Steam 743506 команда `endGame` очищает ссылку на текущего NPC через `0x463FFE`. Следующие команды диалога и ожидания могут обратиться к пустой ссылке по адресу `0x464DF9`. Поместите `endGame` в конец скрипта или добавьте сразу за ней `exit`, если ниже есть другие ветви.

## Интерпретаторы {#implementations}

Команды сгруппированы по контексту. Базовый интерпретатор обрабатывает структурные команды. Списки совместимости могут быть неполными.

1. (NPC Init/Update) `setModel, setCamera, wizform, spell, changeWaypoint, lookAtPlayer, removeNpc, ifTriggerIsActive, moveSystem, movementSpeed,
   lockUserInput, playAnimation, startPrelude, setNpcType, deployNpcAtTrigger, ifCloseToWaypoint, ifNpcModifierHasValue,
   setNpcModifier, defaultWizform, idle, ifPlayerIsClose, setCollision, createDynamicItems, revive, lookAtTrigger`
2. (Применение предмета) `modifyWizform, ifIsWizform`
3. (NPC Trigger/Defeated/Victorious) `ask, say, choice, waitForUser, setCamera, changeWaypoint, fight, changeDatabase, removeNpc, catchWizform, killPlayer, tradingCurrency,
   tradingItem, tradingSpell, tradingWizform, givePlayerCards, setupGambling, ifPlayerHasCards, ifPlayerHasSpecials,
   ifTriggerIsActive, removePlayerCards, lockUserInput, modifyTrigger, playAnimation, npcWizFormEscapes, talk, chafferWizForms,
   deployNpcAtTrigger, delay, removeWizForms, ifNpcModifierHasValue, setNpcModifier, ifPlayerIsClose, ifNumberOfNpcsIs,
   startEffect, setTalkLabels, tradeWizform, createDynamicItems, playVideo, removeNpcAtTrigger, revive, ifTriggerIsEnabled,
   playSound, playInArena, endActorEffect, createSceneObjects, removeBehavior, unlockDoor, endGame, subGame, modifyEffect,
   playPlayerAnimation, playAmyVoice, createDynamicModel, deploySound, givePlayerPresent`
4. (Неиспользуемая ритм-игра) `dance`

Команды управления потоком доступны всегда. `else, setGlobal, beginIf_global, goto, gotoRandomLabel, gotoLabelByRandom, endIf, label, exit`

## Встроенные скрипты {#default-scripts}
В исполняемом файле есть три скрипта боя с дикой феей и один для боя с пятью феями. Последний, вероятно, использовали для отладки.

### Нападение дикой феи (скрипт 1) {#wild-fairy-attacks-player-executed-as-npc-script-1}
```
playInArena0.0
exit
```

### Победа игрока над дикой феей (скрипт 4) {#player-wins-a-fight-against-a-wild-fairy-executed-as-npc-script-4}
Если фея побеждена
```
???.10 //opcode yet to be known
npcWizFormEscapes
```

Если фею удалось поймать
```
say.2627D615.1 (do you want to catch this fairy)
choice.0.B2153621 (yes)
choice.1.2F5B3621 (no)
waitForUser
label.0
removePlayerCards.1.0.arg //arg is the item id of the sphere used
catchWizform
waitForUser
exit
label.1
npcWizFormEscapes
waitForUser
exit
```

### Поражение игрока в бою с дикой феей (скрипт 5) {#player-loses-a-fight-against-a-wild-fairy-executed-as-npc-script-5}
```
killPlayer
exit
```

### Возможный отладочный бой (скрипт 2) {#debug-script-to-test-fights-executed-as-npc-script-2}
```
enterWizform.0.1.1 //Viteria
enterSpell.0.0.0
enterSpell.0.1.60
enterSpell.0.2.10
enterSpell.0.3.70
setNPCType.3
enterWizform.1.15.1 //Rasrow
enterSpell.1.0.0
enterSpell.1.1.61
enterSpell.1.2.11
enterSpell.1.3.70
setNPCType.3
enterWizform.2.10.1 //Corgot
enterSpell.2.0.0
enterSpell.2.1.62
enterSpell.2.2.12
enterSpell.2.3.72
setNPCType.3
enterWizform.3.57.1 //Tinefol
enterSpell.3.0.0
enterSpell.3.1.63
enterSpell.3.2.13
enterSpell.3.3.73
setNPCType.3
enterWizform.4.4.1 //Gremor
enterSpell.4.0.0
enterSpell.4.1.64
enterSpell.4.2.14
enterSpell.4.3.74
setNPCType.3
exit
```
