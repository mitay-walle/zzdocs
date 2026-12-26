# Game crashes {#crashes}

Match the player’s action to the [command log](logging.md#commands) and crash report from the same session. Addresses below apply to Steam `743506`. An address alone cannot establish the cause.

[Crash report](../assets/Crash-session.txt){ download } · [Reading the matching session log](logging.md#session)

## Duels and dialogue {#scripts}

**Retreat from a duel (`ZZ001`).** The fight started in dialogue at a type `3` NPC placement. A final `retreat trigger=-1` entry indicates that the retreat camera had no world trigger.

1. In [Studio](studio.md), inspect the arena in the first argument of [`fight`](../internal/script%20commands/fight.md).
2. Choose an arena without an `Escape` zone (type `45`). For automatic selection (`-1`), check every candidate. The second argument controls opponent count.

<details markdown="1">
<summary>Sample retreat log</summary>

~~~text
ZanCommands.log
2026-01-01T12:00:00.008Z 123 ABCD1234 9 fight.23.0
2026-01-01T12:00:12.009Z 123 retreat trigger=-1
~~~

</details>

**Dialogue after the ending (`ZZ002`).** The `endGame` command clears the active NPC reference. If the same script continues into dialogue and waits for input, it can crash at `0x464DF9`. Insert `exit` immediately after `endGame` if commands follow. A final `endGame` is valid on its own.

<details markdown="1">
<summary>Sample log after the ending</summary>

~~~text
ZanCommands.log
2026-01-01T12:00:00.008Z 123 ABCD1234 9 endGame
2026-01-01T12:00:00.009Z 123 ABCD1234 10 say.6D341F95.0

Trace_0.log
zanthp.exe caused a EXCEPTION_ACCESS_VIOLATION in module zanthp.exe at 0023:00464DF9
~~~

</details>

## Inventory and world {#data}

| When it happens | What to check | Fix |
|---|---|---|
| Hovering over a [spell](../resources/FBS/fb0x03.md) | Tooltip indices in the spell record | Use `0–4` for damage and loadup, `0–5` for mana. |
| Dropping an item into the world | A fault at `0x4E6143` follows `createDynamicItems`. Look for `ITMnnn.DFF` under `Resources/Models/Models/` | Choose a template with a static model or [grant the item directly](../internal/script%20commands/givePlayerCards.md). |
| Loading a save after a pickup | A saved type `1` action points to a model missing its pickup behavior | For a new `Models_v3` entry set `pickupFrom` to an existing instance of the same model with behavior `1001`. Check the final model number against its behavior entry. |

<details markdown="1">
<summary>Sample world item log</summary>

~~~text
ZanCommands.log
2026-01-01T12:00:00.008Z 123 ABCD1234 9 createDynamicItems.120.1.-1

Trace_0.log
zanthp.exe caused a EXCEPTION_ACCESS_VIOLATION in module zanthp.exe at 0023:004E6143
~~~

</details>

## Trigger numbers {#triggers}

For a fault at `0x5869D7`, inspect [triggers in the loaded scene](../resources/SCN/SCN_Trigger.md). The original range is `0–99`. Builds with the extended table support `0–511`. Check script references after merging mods.

Test the fix on a copy of the save.

<details markdown="1">
<summary>Sample trigger fault log</summary>

~~~text
Trace_0.log
zanthp.exe caused a EXCEPTION_ACCESS_VIOLATION in module zanthp.exe at 0023:005869D7
~~~

</details>
