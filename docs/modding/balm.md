# Two mods, one balm {#two-mods-one-balm}

The small balm heals 20 HP. Two mods add 5 and 10 HP for a total of **35 HP**.

## Subscription {#source}

Both mods check `expected` against the original [item](../resources/FBS/fb0x04.md) script. Give the second mod a different `modId` and `modifyWizform.0.10`.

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

## Result {#result}

The original [healing command](../internal/script%20commands/modifyWizform.md) runs once after both bonuses.

~~~text
;.0.5
;.0.10
;.0.20
~~~

Test on a conscious fairy missing at least 35 HP. Expect 30 HP without the first mod or 25 HP without the second.
