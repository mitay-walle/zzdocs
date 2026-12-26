# Atlas baking at deployment {#atlas-baking}

An atlas stores several images in one texture. Each mod supplies individual PNGs. When you select **Deploy Mods** in Vortex, the [Modding Foundation](foundation.md) compiler packs them into a shared atlas for the active profile.

| Before | After |
|---|---|
| ![First four ITM000 frames before deployment](../assets/atlas-before.png){ width="240" } | ![New potion in the first frame with unchanged neighbors](../assets/atlas-after.png){ width="240" } |

[Download the source icon balm.png](../assets/balm.png){ download } · Only frame `0` changed.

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

1. The compiler looks up UID `23173793` in the [item table](../resources/FBS/fb0x04.md).
2. It reads the frame number from the upper 16 bits of the merged item [CardId](../internal/CardId.md).
3. It center-crops the PNG, resizes it to fit the frame and writes it into `ITM000T.BMP`. Black is transparent in this atlas.

Check the icon in the inventory and in text that uses it. Both use the same frame.

## Profile atlases {#sheets}

The compiler updates only affected sheets in `Resources/Bitmaps/`. The suffix `T` marks the color texture and `M` the opacity mask.

| Atlas | Contents | Texture | Mask |
|---|---|---|---|
| `WIZ000` | Fairy portraits | `WIZ000T.BMP` | None |
| `SPL000` | Spell icons | `SPL000T.BMP` | None |
| `ITM000` | Items in inventory and text | `ITM000T.BMP` | None |
| `CLS000` | Square spell class symbols | `CLS000T.BMP` | `CLS000M.BMP` |
| `CLS001` | Round spell class symbols | `CLS001T.BMP` | `CLS001M.BMP` |
| `FSP000` | Orbs, arrows and warnings | `FSP000T.BMP` | `FSP000M.BMP` |
| `INF000` | Status marks, effects and ratings | `INF000T.BMP` | `INF000M.BMP` |
| `LOG000` | Funatics and THQ logos | `LOG000T.BMP` | `LOG000M.BMP` |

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

The profile reserves numbers for new [fairies](../resources/FBS/fb0x01.md) and items even after a mod is disabled. The game indexes portraits by number, so shifting frames could show the wrong fairy in an older save.

New inline symbols can change frames. In `{icon:CLS000:AC000001:4}` the three fields specify the atlas, UID and font slot. The compiler resolves the current frame and updates the opacity mask during deployment.
