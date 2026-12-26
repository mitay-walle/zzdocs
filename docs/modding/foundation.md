# Modding Foundation

[Download ZanZarah Modding Foundation on Nexus Mods](https://www.nexusmods.com/zanzarahthehiddenportal/mods/6)

Modding Foundation exposes game data and rules through external files. Authors describe changes in JSON and supply assets such as PNGs. The ZanZarah extension for Vortex runs the Foundation compiler during deployment. In game, Foundation handles settings, UI and save data.

## What mods can change {#features}

| Task | How it works |
|---|---|
| Edit game data | A mod targets a [table](../resources/FBS/index.md), row UID and field. The compiler combines edits to different fields. |
| Subscribe to an event | `ItemUsed` fires on item use, `NpcInteraction` on interaction and `NpcDefeated` when the player defeats an NPC. |
| Add artwork | The compiler [packs PNGs into an atlas](atlases.md) alongside artwork from other mods. |
| Persist progress | [Save rules](saves.md) write character data to `.zmod`. Shared settings live in `ZanGlobals.zmod`. |
| Add settings | Mods define menu entries, windows and tooltips in JSON. Foundation displays them in game using localized strings. |

## Event example {#events}

In the [potion mod](index.md#source), an `ItemUsed` handler adds 5 HP. At deployment the compiler inserts the command before the original 20 HP heal. With [two subscribers](balm.md), the game applies both bonuses and runs the original heal once.

Install and enable Foundation in Vortex alongside the mods that depend on it. [ZanZarah Studio](https://www.nexusmods.com/zanzarahthehiddenportal/mods/8) is optional for authors who want a visual editor.
