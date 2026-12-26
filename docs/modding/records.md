# Mod records and IDs {#records}

## Create a fairy in Studio {#fairy}

1. Open **Database → Fairies → New fairy** and choose a template and model. The template supplies base stats and spell progression.
2. Select a name and description from [Localization](localization.md) or add entries with **+**.
3. Set the stats. Choose a square PNG or keep the template portrait. Evolution starts disabled.
4. Save the fairy. In **Fairy assignments**, add it to a starter selection, NPC team or merchant stock.
5. In **Finalize mod**, enter a `modId` and build the ZIP. Keep that `modId` across releases.

[JSON example with portrait and stats](atlases.md#fairies)

## Record identity {#identity}

Each [FBS](../resources/FBS/index.md) row has a numeric UID in the game. For an original fairy, use eight hexadecimal digits in JSON, for example `57A6D0A0`.

With `identityVersion: 1`, a new record uses the string ID `modId:type:localId`. In `forest:fairy:fern`, the mod `forest` adds a fairy named `fern` locally. A different mod can reuse that local name.

| `db` | `type` | Example |
|---|---|---|
| 1 | Fairy | `forest:fairy:fern` |
| 2 | Text | `forest:text:fern-name` |
| 3 | Spell | `forest:spell:roots` |
| 4 | Item | `forest:item:seed` |
| 5 | NPC | `forest:npc:keeper` |
| 6 | Dialogue | `forest:dialogue:welcome` |

`modId` and `localId` each contain 1–64 characters. Start with a lowercase letter (a–z) or digit. Dots and hyphens are also allowed after the first character.

Studio may write a local UID such as `ABCDE000`. In the `forest` mod this resolves to `forest:fairy:abcde000`. Vortex assigns an in-game UID at deployment. Keep both names stable so [saves](saves.md#recovery) can identify the record.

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

For a base game fairy, you can target `vanilla:fairy:57a6d0a0`. Changes to different fields combine. For the same field, the last edit in Vortex order wins.
