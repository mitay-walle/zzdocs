# Two mods, one balm {#two-mods-one-balm}

In Steam build 743506 a small balm heals a fairy for 20 HP. One author wants to add 5 HP and another wants to add 10 HP. Both changes can coexist when each author supplies just the bonus.

## What the mod supplies {#source}

Find UID `23173793` in the [item table](../resources/FBS/fb0x04.md). The use field contains `;.0.20`. The symbol `;` stands for [modifyWizform](../internal/script%20commands/modifyWizform.md), argument `0` selects healing and the second argument sets the amount.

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

This is subscription source for the Foundation compiler. The `expected` field includes the original instruction and its trailing newline. If a campaign changes healing, compare the scripts first. Simply replacing the expected value can hide the incompatibility.

Give the second mod a distinct `modId` and use `modifyWizform.0.10`. Both sources use the same base.

## Deployment result {#result}

With the mods in this order, the compiler combines the instructions into one script. The original command runs once.

~~~text title="Combined item script"
;.0.5
;.0.10
;.0.20
~~~

| Enabled mods | Healing |
| --- | ---: |
| Neither | 20 HP |
| First only | 25 HP |
| Second only | 30 HP |
| Both | 35 HP |

Test with a conscious fairy missing at least 35 HP. Start each test from the same save. Disable the first mod, redeploy and check for a gain of 30 HP. If the result stays the same, check for an older compiled package that still includes both contributions.
