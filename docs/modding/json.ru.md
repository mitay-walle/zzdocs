# Формат JSON мода {#json}

## Какой файл положить в ZIP {#files}

| Путь внутри архива | Зачем нужен |
|---|---|
| `small-heal.events.json` | [Добавить 5 HP](#handlers) к исходному лечению. |
| `small-heal.zan.json` | [Заменить скрипт](#scripts) бальзама в Studio. Этот же формат объединяет таблицы, события и сцены. |
| `balm-icon.zan.json` | [Заменить иконку](#icons). Спрайт положите в `icons/balm.png`. |

В каждой строке отдельный пример. В корень ZIP положите **один** JSON. Vortex также распознаёт расширение `.zanmod.json`.

В [Studio](studio.md#review) откройте **Finalize mod**. Значение **Mod ID** задаёт `modId`. При сборке проекта `small-heal` кнопкой **Build mod ZIP** Studio создаёт `small-heal-1.0.0.zip`.

[![Finalize mod · small-heal](../assets/studio-export-en.jpg){ width="340" loading="lazy" }](../assets/studio-export-en.jpg)

Если в **Project files** есть дополнительные файлы, Studio может поместить правки в `Configs/ZanMerge/small-heal.json`. Сохраните структуру готового ZIP.

## Поля мода {#root}

| Поле | Тип | Назначение |
|---|---|---|
| `version` | integer | Версия формата. Укажите `1`. |
| `modId` | string | Уникальное имя мода, например `small-heal`. Сохраняйте его при обновлениях. |
| `release` | string | Версия мода. По умолчанию `1.0.0`. |
| `requires` | object | [Зависимости](merge.md#patch) и их минимальные версии, например `{"forest":"1.0.0"}`. |
| `identityVersion` | integer | Укажите `1` для [строковых ID](records.md#mod-id) новых записей. |

Для `modId` допустимы строчные латинские буквы, цифры, точки и дефисы. Первый символ должен быть буквой или цифрой. Максимум 64 символа, с `state` или `quest.defeat` до 57.

## Разделы JSON {#sections}

| Задача | Поля |
|---|---|
| События и квесты | [`handlers`](#handlers) · [`handlers[].quest`](#quest) · [`state`](#state) |
| Замена скрипта | [`scripts`](#scripts) |
| Таблицы FBS | [`database`](#database) |
| Портреты и значки | [`icons`](#icons) · [`iconLayouts`](#iconlayouts) · [`fairyBook`](#fairybook) |
| Мир и объекты | [`worlds`](#worlds) · [`scenes`](#scenes) |
| Текстуры и звук | [`assets`](#assets) |
| Перевод и арты | [`translation`](#translation) · [`renderedText`](#renderedtext) |

## Подписка `handlers[]` {#handlers}

Для [первого мода без Studio](index.md#source) нужны `version`, `modId` и `handlers`.

[Скачать small-heal.events.json](../assets/small-heal.events.json){ download }

~~~json title="small-heal.events.json"
--8<-- "docs/assets/small-heal.events.json"
~~~

| Поле | Тип | Назначение |
|---|---|---|
| `event` | string | [Событие](events.md) определяет допустимые команды. `ItemUsed` срабатывает при использовании предмета. |
| `uid` | string | [Числовой UID ванилы](records.md#identity) из восьми шестнадцатеричных цифр. Буквы `A–F` заглавные. |
| `expected` | string | [Исходный скрипт](events.md#expected) с переводами строк `\n`. Несовпадение останавливает сборку. |
| `commands` | string[] | Команды по порядку. В примере `modifyWizform.0.5` добавляет 5 HP. Без `quest` нужна хотя бы одна команда. |
| `order` | integer | При деплое Vortex задаёт [порядок модов](merge.md#two-mods-one-balm). В отдельном компиляторе событий меньшие числа идут первыми, по умолчанию `0`. |
| `when` | object | Условие `NpcInteraction`. `item` задаёт [номер предмета](../resources/FBS/fb0x04.md#order), `amount` количество от 1 до 999, по умолчанию 1. Предмет остаётся у игрока. |
| `quest` | object | [Этапы и награда](#quest) для `NpcInteraction`. |

В одном моде пара `event` и `uid` должна быть уникальной.

## Квест `handlers[].quest` {#quest}

| Поле | Тип | Назначение |
|---|---|---|
| `from, to` | integer | Для одного NPC задайте текущий этап `from` и следующий `to`. Допустимо `0 ≤ from < to ≤ 255`. |
| `reward` | object | Награда `{"item":0,"amount":1}` выдаёт один малый бальзам. Обязательна для `defeat`. |

В [квесте с соперником](events.md#linked) вместо `from` и `to` укажите следующие поля.

| Поле | Значение в [примере](events.md#reward) |
|---|---|
| `key` | `"tiralin"`, ключ [сохранённого этапа](saves.md#rules) |
| `scene`, `trigger` | Сцена `232` и точка `14` Болотного Гоблина |
| `defeat.uid` | `"7982B534"`, UID Сиамуса |
| `defeat.scene`, `defeat.trigger` | Сцена `231` и точка `55` Сиамуса |
| `defeat.expected` | Исходный скрипт `Defeated` Сиамуса |

## Правило `state[]` {#state}

| Поле | Тип | Назначение |
|---|---|---|
| `event` | string | `NewGame`, `LoadGame` или `Saving`. |
| `key` | string | Имя переменной мода. Ключ этапа квеста доступен только для чтения. |
| `set, add` | integer | Укажите одно действие. `set` задаёт значение, `add` прибавляет число. |
| `when` | object | Необязательная проверка. `{"key":"tiralin","equals":3}` означает, что [награда уже получена](saves.md#rules). |

## Замена скрипта `scripts[]` {#scripts}

В **Script IDE** выберите предмет `23173793` и скрипт применения. Для лечения на 25 HP замените команду целиком. В `source` укажите итоговые 25 HP, в `handlers[].commands` для того же результата хватило бы прибавки 5 HP.

[![Script IDE · small-heal](../assets/search-en.png){ width="340" loading="lazy" }](../assets/search-en.png)

~~~json title="small-heal.zan.json"
{
  "version": 1,
  "modId": "small-heal",
  "scripts": [{
    "id": "4-23173793-4",
    "expected": ";.0.20\n",
    "source": "modifyWizform.0.25\n"
  }]
}
~~~

| Поле | Тип | Назначение |
|---|---|---|
| `id` | string | Таблица, UID и номер поля. `4-23173793-4` задаёт применение малого бальзама. |
| `expected` | string | Исходный скрипт в кодах движка. |
| `source` | string | Полный [новый скрипт](../internal/Scripts.md). |

## Таблицы `database` {#database}

В **Database → Fairies** строка феи даёт `uid`, столбец здоровья даёт `key: "hp"`. Для [правки Блумеллы](merge.md#fields) с 280 до 290 HP элемент `changes` выглядит так.

[![Database · Fairies](../assets/studio-database-en.jpg){ width="340" loading="lazy" }](../assets/studio-database-en.jpg)

~~~json title="database.changes[]"
{"db":1,"uid":"57A6D0A0","key":"hp","expected":280,"value":290}
~~~

| Поле | Тип | Назначение |
|---|---|---|
| `lang` | string | Кодировка таблиц. `en` для Windows-1252, `ru` для Windows-1251. |
| `changes` | array | В [правке поля](merge.md#patch) `db` задаёт номер таблицы, `uid` запись, `key` поле, `expected` исходное значение, `value` новое. |
| `add` | array | [Новые записи](records.md#mod-id) таблицы. |
| `sequence` | array | `db` задаёт таблицу, `sha256` проверяет оригинал, `remove` перечисляет удаляемые UID, `order` задаёт порядок UID. |

| Поле | Что указать |
|---|---|
| `add[].db`, `uid` | Номер таблицы и UID новой записи. [Типы записей и ID](records.md#mod-id). |
| `add[].template` | UID образца из той же таблицы. |
| `add[].values` | Поля, которые отличаются от образца. Для таблицы 2, например, `{"text":"Hidden grove"}`. |

## Спрайты `icons[]` {#icons}

В **Database** выберите запись и замените изображение. Для [малого бальзама](atlases.md#item) файл `balm.png` лежит в папке `icons` рядом с JSON.

~~~json title="icons[]"
{"db":4,"uid":"23173793","file":"icons/balm.png"}
~~~

| Поле | Что указать |
|---|---|
| `db`, `uid` | Укажите таблицу и [числовой UID ванилы](records.md#identity). `1` фея, `3` заклинание, `4` предмет. |
| `file`, `hd` | Путь `icons/name.png`. Дополнительный `hd` доступен для заклинаний и предметов. |
| `sheet`, `frame` | Для символа укажите атлас и индекс с нуля, например `CLS000` и `1`. Для нового символа используйте `uid` вместо `frame`. |
| `body`, `size` | Для лица NPC (`db: 5`) укажите имя модели тела и размер `60` или `180`. Цель задаёт `uid` либо `frame` от 0 до 43. |

## Дополнительные кадры `iconLayouts[]` {#iconlayouts}

| Поле | Что указать |
|---|---|
| `db`, `count` | `3` или `4`. В `icons` нужна запись той же таблицы. Число кадров от 1 до 1024. |
| `extras[].slot` | Уникальный индекс в пределах от `0` до `count - 1`. |
| `extras[].from`, `file` | Укажите либо номер исходного кадра, либо путь к PNG. |

## Книга фей `fairyBook[]` {#fairybook}

В **Database → Fairy book** выберите фею по `uid`. Поле `frame` задаёт рамку. `"normal"` означает обычную, `"crown"` с короной. Для конкретного кадра укажите число от 0 до 152.

[![Database · Fairy book](../assets/studio-book-en.jpg){ width="340" loading="lazy" }](../assets/studio-book-en.jpg)

## Новые локации `worlds[]` {#worlds}

В **Finalize mod → Project files** добавьте локацию. Откройте её в **3D Scene** для расстановки объектов. [Ссылки на локации и триггеры](scenes.md#links).

~~~json title="worlds[]"
{"type":"scene","localId":"town","number":4001,"template":"sc_2411"}
~~~

| Поле | Что указать |
|---|---|
| `type` | `scene` для локации, `arena` для арены. |
| `localId`, `number` | Постоянное имя и желаемый номер. При конфликте Vortex может назначить другой номер. |
| `template` | Имя исходной сцены без `.scn`. Для встроенной копии Studio пишет `embedded`. |
| `encoding`, `data` | Для `embedded` Studio сжимает данные сцены через `deflate` и записывает их в Base64. |

## Правки сцены `scenes[]` {#scenes}

В **3D Scene** переместите модель. Studio сохранит новую позицию в `models[].values.position`. Для перемещения триггера используется `edits[].value.position`.

[![3D Scene](../assets/studio-world-en.jpg){ width="340" loading="lazy" }](../assets/studio-world-en.jpg)

| Поле | Что указать |
|---|---|
| `name`, `sha256` | Имя сцены без расширения, например `sc_2411`, и контрольная сумма исходного SCN. |
| `edits[].key` | `12:0` указывает на первый триггер с номером 12, `12:1` на второй. |
| `edits[].value` | Полная [запись триггера](../resources/SCN/SCN_Trigger.md). `id` совпадает с номером в `key`. `null` удаляет триггер. |
| `edits[].before` | Ключ существующего триггера, перед которым вставить новый. |
| `models[].section`, `key` | Секция `Models_v3` или `FOModels_v4` и [ключ модели](scenes.md#merge). |
| `models[].values` | Изменённые поля модели, например `position`, `direction`, `name` или `color`. |
| `models[].add`, `remove` | Для новой модели укажите `add: true`, для удаления существующей `remove: true`. |
| `objects[]` | `section` и `key` определяют объект. `record` хранит байты записи в шестнадцатеричном виде. |

## Патчи ресурсов `assets[]` {#assets}

| Поле | Что указать |
|---|---|
| `name`, `expected` | Путь от `Resources/` и SHA-256 исходного файла. |
| `runs` | Для BMP и DDS список пар из смещения в байтах и новых данных в Base64. |
| `audio` | Для WAV полный файл в Base64 вместо `runs`. |

## Перевод другого мода `translation` {#translation}

В **Localization** имена и описания находятся в **Strings**, реплики в **Dialogue**. Для отдельного пакета перевода оставьте на верхнем уровне только `version`, собственный `modId` и `translation`.

[![Localization · Strings](../assets/studio-locales-en.jpg){ width="340" loading="lazy" }](../assets/studio-locales-en.jpg)

| Поле | Что указать |
|---|---|
| `target`, `language` | ID переводимого мода и язык интерфейса, например `forest` и `ru`. |
| `strings` | Переводы по строковым ID, например `{"forest:text:grove":"Скрытая роща"}`. Для реплик используйте тип `dialogue`. |
| `sourceSha256` | Проверка исходных строк мода. |
| `baseSha256` | Контрольные суммы исходных таблиц `2` и `6` по их номерам. |
| `stringsSha256` | Контрольная сумма отсортированных пар ключей и переводов. После правки пересоберите каталог. |

## Надписи на артах `renderedText` {#renderedtext}

В **Localization → Project artwork** выберите язык и текстуру. Для [запекания при деплое](localization.md#artwork) нужен отдельный источник с полями `version`, `modId` и `renderedText`.

| Поле | Что указать |
|---|---|
| `whenEnabled` | ID мода, при включении которого нужны эти арты. |
| `language`, `locales` | Язык и каталоги переводов. Если нужного каталога нет, используется `en`. |
| `strings`, `glyphs` | Подписи по ключам и данные отдельных символов. |
| `layouts`, `fallbackLayouts` | Разметка текстур и запасная разметка для отсутствующих записей. |
