# Events and quests {#events}

In [`handlers`](json.md#handlers), specify the event, target UID and [original script in `expected`](#expected).

| Event | Timing | Commands |
|---|---|---|
| `ItemUsed` | Before item use | `modifyWizform.0.N` heals, `modifyWizform.1.N` grants XP |
| `NpcInteraction` | Before the NPC’s `Trigger` | `say.UID.0` or `say.UID.1` |
| `NpcModelReady` | After the leading `setModel` in `Init` | `startActorEffect.0` or `startActorEffect.1` |
| `NpcDefeated` | Player defeats the NPC | `playSound.0` or the same `say` commands as above |

`N` is a positive integer. In `say` use a [dialogue](../resources/FBS/fb0x06.md) UID. `NpcModelReady` allows one effect per NPC.

Each mod can register one handler per `event` and `uid` pair. [Combined subscriptions](merge.md#two-mods-one-balm) run in Vortex order. The original script runs once.

## One-time reward {#reward}

Talk to the Swamp Goblin with a Medium Healing Potion (`1`) in your inventory. Defeat Seamus and return to the goblin for one Small Healing Potion (`0`). The `when` condition checks for the medium potion only when accepting the quest. It stays in your inventory.

[Download tiralin-trial.zan.json](../assets/tiralin-trial.zan.json){ download }

~~~json title="tiralin-trial.zan.json"
--8<-- "docs/assets/tiralin-trial.zan.json"
~~~

### Reading `expected` {#expected}

`expected` holds a copy of the original game script. At deployment the compiler compares it with the campaign script before adding the quest. The `quest` block defines the reward.

In [Studio](studio.md), open **Script IDE**, find the NPC by UID and switch to **Opcodes**. Copy the entire event script.

| JSON field | NPC | Event |
|---|---|---|
| `handlers[0].expected` | Swamp Goblin `B517A5B4` | `Trigger` |
| `quest.defeat.expected` | Seamus `7982B534` | `Defeated` |

Seamus’s script contains six [commands](../internal/Scripts.md#commands). In JSON, `\n` separates commands and `\\` represents one backslash. Keep the final `\n` too.

| Opcodes | Commands |
|---|---|
| `&.1000` | `setCamera.1000` |
| `\.-1.-1.0` | `setTalkLabels.-1.-1.0` |
| `J.7FB2C535` | `talk.7FB2C535` |
| `#` | `waitForUser` |
| `).3.4` | `changeWaypoint.3.4` |
| `-` | `removeNpc` |

If the compiler reports a mismatch, check the UID, event and original campaign script. Update `expected` only after checking that the quest still works with the changes.

## Defeat and return {#linked}

| Stage | What happens |
|---|---|
| 0 → 1 | The goblin gives the quest in scene `232` at trigger `14` |
| 1 → 2 | The player defeats Seamus in scene `231` at trigger `55` |
| 2 → 3 | The goblin gives one Small Healing Potion |
| 3 | Later conversations give no further reward |

Defeating Seamus before accepting the quest does not count. In `item`, use the [item number](../resources/FBS/fb0x04.md#order) from `CardId`.

Before `LoadGame` and `Saving`, Foundation copies the stage to the `tiralin` key named by `quest.key`. [Save rules](saves.md#rules) can check it in `when`.
