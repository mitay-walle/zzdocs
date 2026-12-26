# Mod with save data {#save-data}

This mod counts loads and saves for each character.

[Download journey.zan.json](../assets/journey.zan.json){ download }

~~~json title="journey.zan.json"
--8<-- "docs/assets/journey.zan.json"
~~~

The `modId` value `journey` identifies this mod. Foundation stores `loads` and `saves` under `script.journey` in the `.zmod` file. Keep this ID across updates to continue counting.

Install a ZIP containing only `journey.zan.json` at its root in Vortex. Enable the mod and [Modding Foundation](foundation.md), then click **Deploy Mods**. The ZanZarah extension compiles the rules into `Configs/ZanState.rules`.

## What persists {#lifecycle}

Start with a save that has never used `journey`. This example assumes no autosaves between steps.

| Action | `loads` | `saves` |
|---|---:|---:|
| Load the character | 1 | 0 |
| Save to a new slot | 1 | 1 |
| Restart and load the new slot | 2 | 1 |
| Save again | 2 | 2 |

`LoadGame` updates memory. Quitting without saving loses the increment. `Saving` includes autosaves. A failed save rolls back its increment.

## Where to check {#inspect}

**Without Studio.** Look for a new or updated `Save/_0000.zmod` beside [`_0000.dat`](../resources/DAT.md). The number identifies the slot. Keep both files together when moving a save.

**In [Studio](studio.md).** Open **Deployment → Saved mod data**. Hover over `script.journey` to see the keys `loads` and `saves`.

[![Slot 0000 and two journey keys](../assets/state-en.png)](../assets/state-en.png)

`×2` means two keys. Studio displays their names.
