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

## Команды {#commands}

| Символ | Аргументов | Остановка | Имя | Описание |
| --- | --- | --- | --- | --- |
| `!` | 2 | Нет | say | [Описание](script%20commands/say.md) |
| `C` | 1 | Нет | setModel | Имя [модели](../resources/AED.md) |
| `"` | 2 | Нет | choice |  |
| `#` | 0 | Да | waitForUser |  |
| `$` | 1 | Нет | label | Номер метки для перехода |
| `&` | 1 | Нет | setCamera | [Описание](script%20commands/setCamera.md) |
| `%` | 0 | Да | exit | Завершить скрипт |
| `'` | 3 | Нет | wizform | [Описание](script%20commands/wizform.md) |
| `(` | 3 | Нет | spell | [Описание](script%20commands/spell.md) |
| `8` | 0 | Нет | else | [Ветвление](#control-flow) |
| `)` | 2 | Да | changeWaypoint |  |
| `*` | 2 | Да | fight | [Описание](script%20commands/fight.md) |
| `+` | 2 | Да | lookAtPlayer | [Описание](script%20commands/lookAtPlayer.md) |
| `,` | 1 | Нет | changeDatabase | Навсегда заменить запись NPC по UID из fb0x05 |
| `-` | 0 | Нет | removeNpc | [Описание](script%20commands/removeNpc.md) |
| `.` | 0 | Да | catchWizform |  |
| `0` | 0 | Да | killPlayer | Поражение игрока |
| `5` | 1 | Нет | tradingCurrency | Задать валюту по UID из fb0x04 |
| `2` | 2 | Нет | tradingItem | Цена и UID предмета из fb0x04 |
| `3` | 2 | Нет | tradingSpell | Цена и UID заклинания из fb0x03 |
| `4` | 2 | Нет | tradingWizform | Цена и UID феи из fb0x01 |
| `1` | 3 | Нет | givePlayerCards | [Описание](script%20commands/givePlayerCards.md) |
| `B` | 3 | Нет | setupGambling | [Описание](script%20commands/setupGambling.md) |
| `6` | 3 | Нет | ifPlayerHasCards | [Описание](script%20commands/ifPlayerHasCards.md) |
| `@` | 2 | Нет | ifPlayerHasSpecials | [Описание](script%20commands/ifPlayerHasSpecials.md) |
| `=` | 1 | Нет | ifTriggerIsActive |  |
| `9` | 3 | Нет | removePlayerCards | [Описание](script%20commands/removePlayerCards.md) |
| `:` | 2 | Да | moveSystem |  |
| `?` | 1 | Нет | movementSpeed | Скорость равна аргументу, делённому на 10 |
| `;` | 2 | Нет | modifyWizform | [Описание](script%20commands/modifyWizform.md) |
| `<` | 1 | Нет | lockUserInput |  |
| `>` | 3 | Нет | modifyTrigger |  |
| `A` | 2 | Да | playAnimation |  |
| `D` | 1 | Нет | ifIsWizform |  |
| `E` | 0 | Да | startPrelude |  |
| `F` | 0 | Да | npcWizFormEscapes |  |
| `G` | 1 | Нет | dance |  |
| `H` | 2 | Нет | setGlobal |  |
| `I` | 2 | Нет | beginIf_global |  |
| `J` | 2 | Нет | talk |  |
| `K` | 1 | Нет | goto |  |
| `L` | 2 | Нет | gotoRandomLabel |  |
| `M` | 3 | Нет | ask |  |
| `N` | 3 | Нет | chafferWizForms |  |
| `O` | 1 | Нет | setNpcType |  |
| `P` | 2 | Нет | deployNpcAtTrigger |  |
| `Q` | 1 | Да | delay |  |
| `R` | 2 | Нет | gotoLabelByRandom |  |
| `S` | 1 | Нет | ifCloseToWaypoint |  |
| `T` | 0 | Нет | removeWizForms |  |
| `U` | 1 | Нет | ifNpcModifierHasValue |  |
| `V` | 3 | Нет | setNpcModifier |  |
| `W` | 3 | Нет | defaultWizForm |  |
| `X` | 0 | Да | idle |  |
| `Y` | 1 | Нет | ifPlayerIsClose |  |
| `Z` | 2 | Нет | ifNumberOfNpcsIs |  |
| `[` | 2 | Нет | startEffect |  |
| `\` | 3 | Нет | setTalkLabels |  |
| `]` | 1 | Нет | setCollision |  |
| `^` | 1 | Нет | tradeWizform |  |
| `_` | 3 | Нет | createDynamicItems |  |
| ``` | 1 | Да | playVideo |  |
| `a` | 1 | Нет | removeNpcAtTrigger |  |
| `b` | 0 | Нет | revive |  |
| `c` | 2 | Нет | lookAtTrigger |  |
| `d` | 1 | Нет | ifTriggerIsEnabled |  |
| `e` | 1 | Нет | playSound |  |
| `f` | 2 | Да | playInArena |  |
| `g` | 1 | Нет | startActorEffect |  |
| `h` | 0 | Нет | endActorEffect |  |
| `i` | 1 | Да | createSceneObjects |  |
| `j` | 1 | Нет | evolveWizForm |  |
| `k` | 1 | Нет | removeBehavior |  |
| `l` | 2 | Нет | unlockDoor |  |
| `m` | 0 | Нет | endGame |  |
| `n` | 3 | Нет | defaultDeck |  |
| `o` | 3 | Нет | subGame |  |
| `p` | 3 | Нет | modifyEffect |  |
| `q` | 2 | Нет | playPlayerAnimation |  |
| `s` | 1 | Нет | playAmyVoice |  |
| `r` | 3 | Нет | createDynamicModel |  |
| `t` | 2 | Нет | deploySound |  |
| `u` | 1 | Нет | givePlayerPresent |  |
| `7` | 0 | Нет | endIf |  |
