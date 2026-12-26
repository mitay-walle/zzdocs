# Два мода на один бальзам {#two-mods-one-balm}

Малый бальзам лечит на 20 HP. Два мода добавляют 5 и 10 HP. Итого **35 HP**.

## Подписка {#source}

Оба мода сверяют `expected` с исходным скриптом [предмета](../resources/FBS/fb0x04.md). Для второго задайте другой `modId` и `modifyWizform.0.10`.

~~~json title="small-heal.events.json"
{
  "version": 1,
  "modId": "small-heal",
  "handlers": [{
    "event": "ItemUsed",
    "uid": "23173793",
    "expected": ";.0.20\n",
    "order": 0,
    "commands": ["modifyWizform.0.5"]
  }]
}
~~~

## Результат {#result}

Исходная [команда лечения](../internal/script%20commands/modifyWizform.md) выполняется один раз, после обеих прибавок.

~~~text
;.0.5
;.0.10
;.0.20
~~~

Проверяйте на живой фее с потерей не менее 35 HP. Без первого мода получите 30 HP, без второго 25 HP.
