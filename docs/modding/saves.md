# Mod with save data {#save-data}

This mod counts loads and saves for each character.

[Download journey.zan.json](../assets/journey.zan.json){ download }

~~~json title="journey.zan.json"
--8<-- "docs/assets/journey.zan.json"
~~~

The `modId` value `journey` identifies this mod. Foundation stores `loads` and `saves` under `script.journey` in the `.zmod` file. Keep this ID across updates to continue counting.

Install a ZIP containing only `journey.zan.json` at its root in Vortex. Enable the mod and [Modding Foundation](foundation.md). The ZanZarah extension compiles the rules into `Configs/ZanState.rules`.

## What persists {#lifecycle}

Start with a save that has never used `journey`. This example assumes no autosaves between steps.

| Action | `loads` | `saves` |
|---|---:|---:|
| Load the character | 1 | 0 |
| Save to a new slot | 1 | 1 |
| Restart and load the new slot | 2 | 1 |
| Save again | 2 | 2 |

`LoadGame` updates memory. Quitting without saving loses the increment. `Saving` includes autosaves. A failed save rolls back its increment.

## `state` rules {#rules}

| Event | Runs |
|---|---|
| `NewGame` | When creating a character |
| `LoadGame` | After loading a slot |
| `Saving` | Before writing a slot, including autosaves |

Choose `set` (assign) or `add` (increment) for each rule. Values are signed 32-bit integers. Missing keys read as zero. Rules run in source order. The condition `"when": {"key": "loads", "equals": 1}` checks this mod’s own counter.

## Where to check {#inspect}

**Without Studio.** Look for a new or updated `Save/_0000.zmod` beside [`_0000.dat`](../resources/DAT.md). The number identifies the slot.

**In [Studio](studio.md).** Open **Deployment → Saved mod data**. Hover over `script.journey` to see the keys `loads` and `saves`.

[![Slot 0000 and two journey keys](../assets/state-en.png)](../assets/state-en.png)

`×2` means two keys. Studio displays their names.

## Transfer and recovery {#recovery}

| File in `Save` | Contents |
|---|---|
| `_0000.dat` | Character and game progress |
| `_0000.zmod` | Mod data and references to mod-owned records |
| `_0000.zpos` | Position and facing from UX Overhaul |
| `ZanGlobals.zmod` | Settings shared by all characters |

Move the files for one slot together. Disabling a mod preserves its keys in `.zmod`.

If a saved fairy, item or spell is unavailable, Foundation offers to create a separate copy. The copy keeps unavailable instances in `foundation.dormant`. Enable the original mod and load the copy with its matching `.zmod`. An occupied index or an existing item stack can delay recovery. Fairies return to storage.

Hover over an entry in **Saved mod data**. `×` means the row is missing. `≠` means the saved [CardId](../internal/CardId.md) differs. The inventory index distinguishes instances of the same record.
