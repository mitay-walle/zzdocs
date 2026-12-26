# Запекание атласов при деплое {#atlas-baking}

В игре **атласы**, в моде **отдельные спрайты**. При развёртывании [Modding Foundation](foundation.md) собирает спрайты из PNG в атласы игры.

| До | После |
|---|---|
| ![Первые четыре кадра ITM000 до замены](../assets/atlas-before.png){ width="240" } | ![Новый бальзам в первом кадре, соседние кадры прежние](../assets/atlas-after.png){ width="240" } |

## Замена иконки малого бальзама {#item}

В корне ZIP разместите `balm-icon.zan.json` и папку `icons` с файлом `balm.png`.

~~~json title="balm-icon.zan.json"
{
  "version": 1,
  "modId": "balm-icon",
  "icons": [
    {"db": 4, "uid": "23173793", "file": "icons/balm.png"}
  ]
}
~~~

1. Сборщик находит малый бальзам в [таблице предметов](../resources/FBS/fb0x04.md) по [числовому UID](../resources/FBS/fb0x04.md#order) `23173793`.
2. Из старших 16 бит итогового [CardId](../internal/CardId.md) предмета получает номер кадра.
3. Подгоняет спрайт под место в атласе.

## Портреты в таблице фей {#fairies}

| Фея | [Формат поля `uid`](records.md#identity) | Пример |
|---|---|---|
| Изменить фею в vanilla | [Числовой UID](../resources/FBS/fb0x01.md#order) | `57A6D0A0` |
| Добавить фею в моде | [Строковый ID](records.md#mod-id) `modId:fairy:localId` | `forest:fairy:fern` |

Для новой феи укажите один и тот же `uid` в `database.add` и `icons`. При деплое Vortex назначит игровой UID. Кадр в `WIZ000T.BMP` определяется номером феи из `CardId`.

В `forest.zan.json` новая фея наследует имя и модель от шаблона `846D6720`. Мод задаёт 251 HP и портрет. Поле `cardId` заполняет сборщик.

~~~json title="forest.zan.json"
{
  "version": 1,
  "modId": "forest",
  "identityVersion": 1,
  "database": {
    "lang": "en",
    "add": [{
      "db": 1, "uid": "forest:fairy:fern",
      "template": "846D6720",
      "values": {"hp": 251}
    }]
  },
  "icons": [{"db": 1, "uid": "forest:fairy:fern", "file": "icons/a.png"}]
}
~~~

Два мода могут назвать фею `fern`. По префиксам `forest` и `meadow` сборщик различает их портреты.

| ID в моде | HP | Спрайт мода | Кадр в игре |
|---|---:|---|---:|
| `forest:fairy:fern` | 251 | `icons/a.png` | 78 |
| `meadow:fairy:fern` | 252 | `icons/b.png` | 77 |

Если отключить первый мод, вторая фея сохранит кадр 77. Если вернуть первый мод и поменять порядок, обе феи получат прежние портреты.

## Феи и шары {#fairies-and-spheres}

При деплое Foundation собирает страницу справки `HLP003T.BMP` для Global Mod. Стрелки показывают превращения из скриптов применения [предметов](../resources/FBS/fb0x04.md). Имена фей зависят от языка игры, а значки предметов берутся из итогового [атласа `ITM000`](#sheets).

[![Global Mod · Феи и шары](../assets/global-fairies-spheres.png){ width="560" loading="lazy" }](../assets/global-fairies-spheres.png)

## Таблица эффективности стихий {#balance}

При деплое Foundation заново рисует `HLP004T.BMP` по текущему [балансу урона](../internal/Spell%20Damage.md#formula). Для каждой пары стихий цвет зависит от множителя `ClassF`. При `ClassF > 1` ячейка зелёная, при `ClassF < 1` красная, при `ClassF = 1` чёрная. Подписи берутся из локализации.

[![Таблица эффективности стихий после сборки](../assets/effectiveness-ru.png){ width="390" }](../assets/effectiveness-ru.png)

## Атласы игры {#sheets}

Сборщик обновляет только затронутые атласы в `Resources/Bitmaps/`. Суффикс `T` обозначает цвет, `M` обозначает маску прозрачности.

<div class="zz-gallery zz-sheets" markdown="1">

**WIZ000** · Портреты фей<br>
[![Портреты фей](../assets/sheet-WIZ000.png)](../assets/sheet-WIZ000.png)
`WIZ000T.BMP`

**SPL000** · Иконки заклинаний<br>
[![Иконки заклинаний](../assets/sheet-SPL000.png)](../assets/sheet-SPL000.png)
`SPL000T.BMP`

**ITM000** · Предметы в инвентаре и тексте<br>
[![Предметы в инвентаре и тексте](../assets/sheet-ITM000.png)](../assets/sheet-ITM000.png)
`ITM000T.BMP`

**CLS000** · Квадратные значки классов заклинаний<br>
[![Квадратные значки классов заклинаний](../assets/sheet-CLS000.png)](../assets/sheet-CLS000.png)
`CLS000T.BMP` `CLS000M.BMP`

**CLS001** · Круглые значки классов заклинаний<br>
[![Круглые значки классов заклинаний](../assets/sheet-CLS001.png)](../assets/sheet-CLS001.png)
`CLS001T.BMP` `CLS001M.BMP`

**FSP000** · Сферы, стрелки и предупреждения<br>
[![Сферы, стрелки и предупреждения](../assets/sheet-FSP000.png)](../assets/sheet-FSP000.png)
`FSP000T.BMP` `FSP000M.BMP`

**INF000** · Статусы, эффекты и шкалы<br>
[![Статусы, эффекты и шкалы](../assets/sheet-INF000.png)](../assets/sheet-INF000.png)
`INF000T.BMP` `INF000M.BMP`

**LOG000** · Логотипы Funatics и THQ<br>
[![Логотипы Funatics и THQ](../assets/sheet-LOG000.png)](../assets/sheet-LOG000.png)
`LOG000T.BMP` `LOG000M.BMP`

</div>

Портреты персонажей для диалогов хранятся по одному в `FACES/<body>.BMP`.

## Что меняется при повторном деплое {#order}

Сборщик каждый раз берёт исходный атлас активной кампании. Если отдельного файла нет, он читает его из `DATA_0.PAK`.

| Изменение в Vortex | Результат |
|---|---|
| Два мода меняют разные предметы | В атласе видны обе иконки. |
| Оба меняют малый бальзам | Видна иконка последнего мода в порядке Vortex. |
| Отключили последний мод | Возвращается иконка предыдущего мода. |
| Отключили обе замены | Возвращается исходная иконка кампании. |

## Номера кадров и сохранения {#identity}

Номера новых фей и предметов остаются за ними после отключения мода.

У новых символов в тексте кадр может меняться. В ссылке `{icon:CLS000:AC000001:4}` укажите атлас, UID и слот шрифта. При сборке компилятор подставит актуальный номер кадра и обновит маску прозрачности.
