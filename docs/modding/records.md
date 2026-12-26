# Vanilla UIDs and string IDs in mods {#records}

## Edit a vanilla record {#identity}

Use the original record’s numeric UID in `uid`. Write it as eight hexadecimal digits in JSON.

| Edit | Lookup | Example |
|---|---|---|
| Fairy | [Numeric fairy UID](../resources/FBS/fb0x01.md#order) | `57A6D0A0` |
| Spell | [Numeric spell UID](../resources/FBS/fb0x03.md#order) | `16AC5392` |
| Item | [Numeric item UID](../resources/FBS/fb0x04.md#order) | `23173793` |

## Add a mod record {#mod-id}

With `identityVersion: 1`, a new record uses the string ID `modId:type:localId`. In `forest:fairy:fern`, the mod `forest` adds a fairy named `fern` locally. A different mod can reuse that local name.

| `db` | `type` | Example |
|---|---|---|
| 1 | Fairy | `forest:fairy:fern` |
| 2 | Text | `forest:text:fern-name` |
| 3 | Spell | `forest:spell:roots` |
| 4 | Item | `forest:item:seed` |
| 5 | NPC | `forest:npc:keeper` |
| 6 | Dialogue | `forest:dialogue:welcome` |

Use 1–64 lowercase letters (a–z), digits, dots or hyphens for each `modId` and `localId`. A dot or hyphen cannot come first.

Keep `modId` and `localId` stable across updates so [saves](saves.md#recovery) can find the record.

## Create a fairy in Studio {#fairy}

1. Open **Database → Fairies → New fairy** and choose a template and model. The template supplies base stats and spell progression.
2. Select a name and description from [Localization](localization.md) or add entries with **+**.
3. Set the stats. Choose a square PNG or keep the template portrait. Evolution starts disabled.
4. Save the fairy. In **Fairy assignments**, add it to a starter selection, NPC team or merchant stock.
5. In **Finalize mod**, enter a `modId` and build the ZIP. Keep that `modId` across releases.

[JSON example with portrait and stats](atlases.md#fairies)

[Patch another mod and check `expected`](merge.md#patch){#patch}
