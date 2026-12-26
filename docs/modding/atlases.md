# Atlas baking at deployment {#atlas-baking}

The game uses **atlases**. Mods supply **individual sprites**. At deployment, [Modding Foundation](foundation.md) packs the PNG sprites into the game’s atlases.

| Before | After |
|---|---|
| ![First four ITM000 frames before deployment](../assets/atlas-before.png){ width="240" } | ![New potion in the first frame with unchanged neighbors](../assets/atlas-after.png){ width="240" } |

## Replace the Small Healing Potion icon {#item}

Place `balm-icon.zan.json` and the `icons` folder containing `balm.png` at the root of the ZIP.

~~~json title="balm-icon.zan.json"
{
  "version": 1,
  "modId": "balm-icon",
  "icons": [
    {"db": 4, "uid": "23173793", "file": "icons/balm.png"}
  ]
}
~~~

1. The compiler looks up [numeric UID](../resources/FBS/fb0x04.md#order) `23173793` in the [item table](../resources/FBS/fb0x04.md).
2. It reads the frame number from the upper 16 bits of the merged item [CardId](../internal/CardId.md).
3. Fits the sprite into its slot in the atlas.

## Portraits in the fairy table {#fairies}

| Fairy | [`uid` format](records.md#identity) | Example |
|---|---|---|
| Edit a vanilla fairy | [Numeric UID](../resources/FBS/fb0x01.md#order) | `57A6D0A0` |
| Add a mod fairy | [String ID](records.md#mod-id) `modId:fairy:localId` | `forest:fairy:fern` |

For a new fairy, use the same `uid` in `database.add` and `icons`. Vortex assigns the in-game UID at deployment. The fairy number in `CardId` selects the frame in `WIZ000T.BMP`.

In `forest.zan.json` the new fairy inherits its name and model from template `846D6720`. The mod supplies 251 HP and a portrait. The compiler assigns `cardId`.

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

Two mods can both name a fairy `fern`. The `forest` and `meadow` prefixes keep their portraits distinct.

| String ID | HP | Mod sprite | Game frame |
|---|---:|---|---:|
| `forest:fairy:fern` | 251 | `icons/a.png` | 78 |
| `meadow:fairy:fern` | 252 | `icons/b.png` | 77 |

Disable the first mod and the second fairy keeps frame 77. Restore the first mod and reverse their order. Both fairies keep their portraits.

## Fairies and Spheres {#fairies-and-spheres}

At deployment, Foundation builds the `HLP003T.BMP` help page for Global Mod. The arrows show transformations from [item use scripts](../resources/FBS/fb0x04.md). Fairy names follow the game language. Item icons come from the final [`ITM000` atlas](#sheets).

[![Global Mod · Fairies and Spheres](../assets/global-fairies-spheres-en.png){ width="560" loading="lazy" }](../assets/global-fairies-spheres-en.png)

## Elemental effectiveness chart {#balance}

At deployment Foundation redraws `HLP004T.BMP` from the current [damage balance](../internal/Spell%20Damage.md#formula). The `ClassF` multiplier for each pair of elements sets the cell color. Values above 1 give green, below 1 red and exactly 1 black. Labels come from the selected language.

[![Rendered effectiveness chart](../assets/effectiveness-en.png){ width="390" }](../assets/effectiveness-en.png)

## Game atlases {#sheets}

The compiler updates only affected sheets in `Resources/Bitmaps/`. The suffix `T` marks the color texture and `M` the opacity mask.

<div class="zz-gallery zz-sheets" markdown="1">

**WIZ000** · Fairy portraits<br>
[![Fairy portraits](../assets/sheet-WIZ000.png)](../assets/sheet-WIZ000.png)
`WIZ000T.BMP`

**SPL000** · Spell icons<br>
[![Spell icons](../assets/sheet-SPL000.png)](../assets/sheet-SPL000.png)
`SPL000T.BMP`

**ITM000** · Items in inventory and text<br>
[![Items in inventory and text](../assets/sheet-ITM000.png)](../assets/sheet-ITM000.png)
`ITM000T.BMP`

**CLS000** · Square spell class symbols<br>
[![Square spell class symbols](../assets/sheet-CLS000.png)](../assets/sheet-CLS000.png)
`CLS000T.BMP` `CLS000M.BMP`

**CLS001** · Round spell class symbols<br>
[![Round spell class symbols](../assets/sheet-CLS001.png)](../assets/sheet-CLS001.png)
`CLS001T.BMP` `CLS001M.BMP`

**FSP000** · Orbs, arrows and warnings<br>
[![Orbs, arrows and warnings](../assets/sheet-FSP000.png)](../assets/sheet-FSP000.png)
`FSP000T.BMP` `FSP000M.BMP`

**INF000** · Status marks, effects and ratings<br>
[![Status marks, effects and ratings](../assets/sheet-INF000.png)](../assets/sheet-INF000.png)
`INF000T.BMP` `INF000M.BMP`

**LOG000** · Funatics and THQ logos<br>
[![Funatics and THQ logos](../assets/sheet-LOG000.png)](../assets/sheet-LOG000.png)
`LOG000T.BMP` `LOG000M.BMP`

</div>

NPC dialogue portraits use individual files in `FACES/<body>.BMP`.

## What happens on redeployment {#order}

Each build starts from the active campaign’s base atlas. If there is no loose file, the compiler reads the sheet from `DATA_0.PAK`.

| Vortex change | Result |
|---|---|
| Two mods edit different items | Both icons appear. |
| Both edit the Small Healing Potion | The last mod in Vortex order supplies the icon. |
| Disable the last mod | The earlier mod’s icon returns. |
| Disable both overrides | The campaign’s original icon returns. |

## Frame numbers and saves {#identity}

New fairies and items keep their assigned numbers when a mod is disabled.

New inline symbols can change frames. In `{icon:CLS000:AC000001:4}` the three fields specify the atlas, UID and font slot. The compiler resolves the current frame and updates the opacity mask during deployment.
