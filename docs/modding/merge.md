# Mod conflicts and merges {#merge}

Mods can edit different fields of the same [FBS table](../resources/FBS/index.md) row without a conflict. At deployment Vortex compares the table, [record UID](records.md) and field name in `database.changes`.

## Two mods edit one fairy {#fields}

Blumella’s UID in the [fairy table](../resources/FBS/fb0x01.md#order) is `57A6D0A0`. One mod raises her speed and another increases her health.

| Changes | Speed `speed` | Health `hp` |
|---|---:|---:|
| Vanilla | 4 | 280 |
| First mod only | **5** | 280 |
| Second mod only | 4 | **290** |
| Both in either order | **5** | **290** |

If a third mod sets health to 300 HP, only the second and third mods conflict. In Vortex, place the mod with the desired `hp` value last. Speed stays at 5.

Damage belongs to the [spell table](../resources/FBS/fb0x03.md#order). Changing spell damage also works alongside a fairy health edit.

## Two mods, one balm {#two-mods-one-balm}

Both mods subscribe to [`ItemUsed`](events.md). The game applies both bonuses and runs the original heal once. The small balm restores **20 + 5 + 10 = 35 HP**. If both mods replace the entire script, Vortex uses the last replacement.

1. Enable the [first mod without Studio](index.md#source). Disable the Studio version if installed.
2. Copy [the source](../assets/small-heal.events.json){ download } to `extra-heal.events.json`. Change two fields. Keep [`expected`](#expected) unchanged because both mods check the original script.

| Field | First mod | Second mod |
|---|---|---|
| `modId` | `small-heal` | `extra-heal` |
| `commands[0]` | `modifyWizform.0.5` | `modifyWizform.0.10` |

Zip the second file separately as `extra-heal.zip`. Install and enable it in Vortex.

With `small-heal` first in Vortex, the [healing script](../internal/script%20commands/modifyWizform.md) looks like this. The original command runs once.

~~~text
;.0.5
;.0.10
;.0.20
~~~

Use the same conscious fairy missing at least 35 HP. After each change, reload the save from before the heal.

| Enabled mods | Healing |
|---|---:|
| Both in either order | 35 HP |
| Only `extra-heal` | 30 HP |
| Only `small-heal` | 25 HP |
| Neither | 20 HP |

## Patch another mod {#patch}

Declare the minimum version of the owning mod in `requires`. Use the qualified ID and original `expected` value in `database.changes`.

~~~json
{
  "version": 1,
  "modId": "fern-balance",
  "identityVersion": 1,
  "requires": {"forest": "1.0.0"},
  "database": {
    "lang": "en",
    "changes": [{
      "db": 1, "uid": "forest:fairy:fern",
      "key": "hp", "expected": 251, "value": 260
    }]
  }
}
~~~

## Why use `expected`? {#expected}

This patch changes the [fairy from `forest`](atlases.md#fairies) from 251 to 260 HP. `expected` checks the original value and `value` sets the final one.

If an update to `forest` raises health to 300 HP, the compiler stops. Otherwise the patch would reduce health to 260. To keep the 9 HP bonus, use `"expected": 300, "value": 309`.

For [event subscriptions](events.md), `expected` contains the original script. [Two balm mods](#two-mods-one-balm) check the same script and add their own commands.
