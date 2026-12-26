# Events and quests {#events}

Each `handlers` entry specifies an event, target UID and original script in `expected`. Copy the opcodes from **Script IDE** including the final `\n`. A different campaign script stops the build.

| Event | Timing | Commands |
|---|---|---|
| `ItemUsed` | Before item use | `modifyWizform.0.N` heals, `modifyWizform.1.N` grants XP |
| `NpcInteraction` | Before the NPC’s `Trigger` | `say.UID.0` or `say.UID.1` |
| `NpcModelReady` | After the leading `setModel` in `Init` | `startActorEffect.0` or `startActorEffect.1` |
| `NpcDefeated` | Player defeats the NPC | `playSound.0` or the same `say` commands as above |

`N` is a positive integer. In `say` use a [dialogue](../resources/FBS/fb0x06.md) UID. `NpcModelReady` allows one effect per NPC.

Each mod can register one handler per `event` and `uid` pair. [Combined subscriptions](balm.md) run in Vortex order. The original script runs once.

## One-time reward {#reward}

In this Steam `743506` example, an NPC gives one unit of item 0 if the player has item 1. The `when` check leaves item 1 in the inventory.

~~~json title="visitor.events.json"
{
  "version": 1,
  "modId": "visitor",
  "handlers": [{
    "event": "NpcInteraction",
    "uid": "8B410394",
    "expected": "!.6D341F95.0\n#\n",
    "when": {"item": 1, "amount": 1},
    "quest": {"from": 0, "to": 1, "reward": {"item": 0, "amount": 1}}
  }]
}
~~~

Use the item number from [CardId](../internal/CardId.md) for `item`. The first reward changes the NPC state from 0 to 1. Later conversations skip the reward. State belongs to the NPC placement in the scene. Check which values its scripts already use before choosing `from` and `to`.

## Defeat and return {#linked}

| Stage | Action |
|---|---|
| 0 → 1 | Accept the quest from the giver |
| 1 → 2 | Defeat the opponent in `quest.defeat` in another scene |
| 2 → 3 | Return to collect the reward |

Set `quest.scene` and `quest.trigger` to the giver’s placement. For the opponent, supply `uid`, `scene`, `trigger` and the original `Defeated` script in `expected`. Defeating the opponent before acceptance does not count.

Before `LoadGame` and `Saving`, Foundation copies the stage to `quest.key`. [Save rules](saves.md#rules) can read it in `when`. NPC state controls the stage in game.
