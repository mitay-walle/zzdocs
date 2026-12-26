# Первый мод для ZanZarah {#modding-principles}

Малый бальзам будет лечить на **25 HP вместо 20**. Для базовой кампании нужны Vortex с расширением ZanZarah и включённый [Modding Foundation](foundation.md).

## Выберите один способ {#source}

=== "В Studio"

    1. Установите [ZanZarah Studio с Nexus Mods](https://www.nexusmods.com/zanzarahthehiddenportal/mods/8).
    2. Запустите Studio через [Vortex → ZanZarah → Tools → ZanZarah Studio Portable](studio.md#setup).
    3. В пустом проекте откройте **Script IDE**. В поиске введите [числовой UID](../resources/FBS/fb0x04.md#order) `23173793` и выберите «Малый бальзам».
    4. Замените `modifyWizform.0.20` на `modifyWizform.0.25`. Сохраните скрипт клавишами Ctrl+S.

        [![Поиск по UID и новая величина лечения](../assets/search-ru.png)](../assets/search-ru.png)

    5. Откройте **Finalize mod**. Введите `small-heal` в поле **Mod ID**. Проверьте, что изменилась только одна строка, и нажмите **Собрать ZIP**.

        [![Сравнение скриптов перед сборкой, 20 и 25 HP](../assets/diff-ru.png)](../assets/diff-ru.png)

=== "Без Studio"

    [Скачать small-heal.events.json](../assets/small-heal.events.json){ download }

    ~~~json title="small-heal.events.json"
    --8<-- "docs/assets/small-heal.events.json"
    ~~~

    При `ItemUsed` для предмета `23173793` игра сначала [добавит 5 HP](../internal/script%20commands/modifyWizform.md), затем выполнит исходное лечение на 20 HP. Чтобы поменять прибавку, измените последнюю цифру в `modifyWizform.0.5`. В `expected` оставьте исходную команду вместе с `\n`.

    Поместите [JSON](json.md) в корень `small-heal.zip`. Эту версию можно [объединить с другой прибавкой](merge.md#two-mods-one-balm).

## Установка {#install}

Установите собранный ZIP-архив в Vortex и включите `small-heal`.

## Проверка {#verification}

1. Запустите игру.
2. Выберите живую фею, которой не хватает хотя бы 25 HP.
3. Используйте малый бальзам.
4. Убедитесь, что фея восстановила **25 HP**.

[Выбор вариантов при установке (FOMOD)](fomod.md)
