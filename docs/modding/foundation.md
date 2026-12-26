# Modding Foundation

[Download ZanZarah Modding Foundation on Nexus Mods](https://www.nexusmods.com/zanzarahthehiddenportal/mods/6)

Modding Foundation exposes game data and rules through external files. Authors describe changes in JSON and supply assets such as PNGs. The ZanZarah extension for Vortex runs the Foundation compiler during deployment. In game, Foundation handles settings, UI and save data.

## What mods can change {#features}

| Task | How it works |
|---|---|
| [Edit or add a record](records.md) | Vortex maps a string ID to an in-game UID and [merges changes to different fields](merge.md#fields). |
| [Subscribe to an event](events.md) | Run commands on item use, NPC interaction, model setup or victory. |
| [Edit a scene](scenes.md) | Add a location, move an object or link an NPC to a trigger. |
| [Replace a sprite](atlases.md) | The compiler fits the PNG into its atlas frame. |
| [Save progress](saves.md) | Foundation stores string IDs and links NPCs to spawn points in `.zmod`. |
| [Add a setting](localization.md#settings) | Define a toggle and translate its label. |

## Event example {#events}

In the [potion mod](index.md#source), an `ItemUsed` handler adds 5 HP. At deployment the compiler inserts the command before the original 20 HP heal. With [two subscribers](merge.md#two-mods-one-balm), the game applies both bonuses and runs the original heal once.

Install and enable Foundation in Vortex alongside the mods that depend on it.
