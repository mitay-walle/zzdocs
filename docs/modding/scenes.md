# Scenes and triggers {#scenes}

## Add a location {#location}

1. In Studio, open **Finalize mod → Project files → + Location**.
2. Choose a template scene. Select the name through [Localization](localization.md).
3. Open the copy in **3D Scene**. Check NPCs, entrances and exits. Swapping the [BSP](../resources/BSP.md) leaves objects at their original coordinates.
4. Add a way in from an existing scene. Save both scenes in the project.

## Mod references {#links}

In `worlds`, supply a stable `localId` and a preferred number. Vortex can assign a free number if two mods request the same one. This `worlds` entry belongs to the `forest` mod.

~~~json
{"type":"scene","localId":"town","number":4001,"template":"sc_2411"}
~~~

| Target | Reference |
|---|---|
| New location | `@{forest:scene:town}` |
| Entrance with `entryId` set to `gate` | `@{forest:entry:town.gate}` |
| Trigger with `localId` set to `guard` | `@{forest:trigger:town.guard}` |
| Second occurrence of trigger 12 in the base scene | `@{vanilla:trigger:sc_2411.12.1}` |

In Studio, select a [trigger](../resources/SCN/SCN_Trigger.md) by number. Studio exports references for added triggers. At deployment Vortex inserts the final number into supported commands.

~~~text
deployNpcAtTrigger.@{forest:trigger:sc_2411.post}.0
~~~

Here `0` selects the speaker. The command [moves the existing NPC](../internal/Scripts.md#placement) to trigger `post` in `sc_2411`. Include that scene in the merge. Numeric references remain fixed.

## Merging one scene {#merge}

| Edits | Result |
|---|---|
| Position and color of the same model | Both changes apply |
| Different coordinates of one position vector | The last mod supplies the whole vector |
| One mod removes a model, a later mod edits it | The model returns with the edits |

In `Models_v3` and `FOModels_v4`, key `35:0` means the first occurrence of model ID 35 in the original section. For [collectible objects](crashes.md#data), set `pickupFrom`.

Keep `localId` stable across updates to preserve [NPC state in the scene](saves.md#npc). If the character is in a location from a disabled mod, enable that mod before [loading the save](saves.md#recovery).
