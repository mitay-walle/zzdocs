# Merging mods {#merge}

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

For [event subscriptions](events.md), `expected` contains the original script. [Two balm mods](balm.md) check the same script and add their own commands.
