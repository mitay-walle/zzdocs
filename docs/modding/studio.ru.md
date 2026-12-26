# ZanZarah Studio

## Первый запуск {#setup}

1. Установите [ZanZarah Studio с Nexus Mods](https://www.nexusmods.com/zanzarahthehiddenportal/mods/8) через Vortex.
2. В Vortex выберите **ZanZarah** и откройте **Tools**.
3. Нажмите **▶** справа от **ZanZarah Studio Portable**.

    [![Vortex, раздел Tools и кнопка запуска ZanZarah Studio Portable](../assets/vortex-studio.png)](../assets/vortex-studio.png)

Vortex передаёт путь к игре автоматически. Если запускаете `Studio.exe` напрямую, выберите папку ZanZarah с `Data` и `System`.

## Окна Studio {#windows}

<div class="zz-gallery" markdown="1">

[![3D-сцена](../assets/studio-world-ru.jpg)](../assets/studio-world-ru.jpg)
**3D-сцена**<br>
В [сцене](scenes.md) выберите объект, чтобы изменить его положение или открыть скрипт NPC.

[![База данных](../assets/studio-database-ru.jpg)](../assets/studio-database-ru.jpg)
**База данных**<br>
В [таблице фей](../resources/FBS/fb0x01.md) сравните здоровье, скорость и эволюцию. [Создайте фею по шаблону](records.md#fairy).

[![Книга фей](../assets/studio-book-ru.jpg)](../assets/studio-book-ru.jpg)
**Книга фей**<br>
Найдите фею по имени или UID. Выберите фон ячейки до поимки. Корона босса меняет только оформление.

[![Редактор скриптов](../assets/studio-scripts-ru.jpg)](../assets/studio-scripts-ru.jpg)
**Редактор скриптов**<br>
Выберите событие и измените [команды](../internal/Scripts.md#commands). Справа видны аргументы выбранной команды.

[![Локализация](../assets/studio-locales-ru.jpg)](../assets/studio-locales-ru.jpg)
**Локализация**<br>
Сравните [переводы](localization.md) по ключу и найдите пропущенные строки.

[![Сборка мода](../assets/studio-export-ru.jpg)](../assets/studio-export-ru.jpg)
**Сборка мода**<br>
Сравните изменения с оригиналом, укажите `modId` и соберите ZIP для Vortex.

</div>

## Проверка перед сборкой {#review}

В **Finalize mod** синим отмечены ваши правки, фиолетовым изменения других модов, жёлтым пересечения в одном поле или событии. В **Deployment** можно посмотреть результат последней сборки и порядок обработчиков.

[Первый мод](index.md) · [Развёртывание и сохранения](saves.md#inspect) · [История команд](logging.md#commands) · [Отладка](logging.md#debug) · [Вылеты](crashes.md)
