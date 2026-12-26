# Mods and saves {#save-data}

When the player saves, the game writes numeric UIDs to [`_0000.dat`](../resources/DAT.md). [Modding Foundation](foundation.md) stores [string IDs from mods](records.md#mod-id) in the matching `_0000.zmod`. The number identifies the save slot.

## Items, fairies and spells {#lifecycle}

The `forest` mod adds an item, a fairy and a spell. When the player has them in their inventory, Foundation records their identities in `foundation.resources`.

| In the inventory | String ID in `.zmod` |
|---|---|
| Item | `forest:item:seed` |
| Fairy | `forest:fairy:fern` |
| Spell | `forest:spell:roots` |

If an update assigns the fairy a different numeric UID, Foundation can find it by `forest:fairy:fern`. The fairy keeps its experience. Keep `modId` and `localId` stable across updates to preserve this link.

## NPCs and quest progress in a scene {#npc}

A mod adds `forest:npc:keeper` to the [scene](scenes.md#links) `vanilla:scene:sc_2411` at the spawn point `forest:trigger:sc_2411.keeper`.

The quest script changes the NPC’s state after giving the reward. The game records that change in `.dat` for this scene and spawn point. Foundation links the change to the NPC and its placement in `.zmod`. Another placement of the same NPC in a different scene has its own state.

After loading, the script checks the saved stage and skips the reward if already claimed. A different NPC assigned the old trigger number does not inherit that progress.

### Read the quest stage {#rules}

In the [Swamp Goblin example](events.md#reward), `quest.key` names the key `tiralin`. Foundation copies the quest stage to this key on load and save. In `state` rules, `"when": {"key": "tiralin", "equals": 3}` checks whether the player has claimed the reward.

## Placeholders for disabled mods {#inspect}

Placeholders let you keep playing the same save while a mod is temporarily disabled. You keep the mod’s items, fairies and spells even if you save again.

During deployment, Vortex replaces missing objects from the disabled mod with placeholders if their IDs appear in the mod save file (`.zmod`). When you enable the mod again, the next deployment restores the original objects.

| Object | What the player sees |
|---|---|
| Item | A stack with a `!` icon and the mod name |
| Fairy | A `!` icon in the party or storage |
| Spell | A `!` icon in the inventory or on the fairy |
| NPC | A character at the original location without the quest or rewards |

Hover over `!` to see the full ID, such as `forest:item:seed`. Approach an NPC to see its ID overhead. Search for the same ID in the `missing-resource` warnings in the [Vortex journal](logging.md#files).

<div class="zz-gallery" markdown="1">

[![Fairy and item placeholders in the inventory](../assets/save-inventory.jpg)](../assets/save-inventory.jpg)
**Fairy and item**

[![Spell placeholder equipped by a fairy](../assets/save-spells.jpg)](../assets/save-spells.jpg)
**Equipped spell**

[![NPC placeholder to Amy’s right](../assets/save-npc.jpg)](../assets/save-npc.jpg)
**NPC placeholder to Amy’s right**

</div>

Vortex remembers the NPC spawn point when you deploy with the mod enabled. The NPC placeholder only appears if the original scene is present and unchanged.

Keep `modId`, object IDs and spawn point IDs stable across updates.

## Transfer and recovery {#recovery}

| File in `Save` | Contents |
|---|---|
| `_0000.dat` | Character and game progress |
| `_0000.zmod` | Mod data and references to mod-owned records |
| `_0000.zpos` | Position and facing from UX Overhaul |
| `ZanGlobals.zmod` | Settings shared by all characters |

Move the files for one slot together. Disabling a mod preserves its keys in `.zmod`.

If a placeholder cannot be created, Foundation offers a separate recovery copy. Its `.zmod` keeps the missing objects’ data. Enable the mod and load the copy to restore them.
