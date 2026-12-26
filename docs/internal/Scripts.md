# Script language

## General information

The database contains five [NPC event fields](../resources/FBS/fb0x05.md) and one [item use field](../resources/FBS/fb0x04.md). The executable also contains [default scripts](#default-scripts).

## General format

Each line contains one command. A single character identifies the operation. Periods separate the arguments, typically decimal numbers or hexadecimal UIDs. The [command table](#commands) pairs these compact forms with readable names.

~~~text
!.6D341F95.0
#
~~~

This example uses [say](script%20commands/say.md) with a [dialogue UID](../resources/FBS/fb0x06.md), then `waitForUser`. The dialogue text lives in a separate record.

On Steam build 743506 the parser at `0x48EE7B` reads the first byte of the token before the first period. For example, `#&.1006` executes only the wait. Put `&.1006` on a separate line for the [camera change](script%20commands/setCamera.md).

## Commands

| Opcode | Name | Max args | Stops | Action |
| :---: | --- | :---: | :---: | --- |
| <code>!</code> | [`say`](script%20commands/say.md) | 2 | No | Show dialogue |
| <code>C</code> | `setModel` | 1 | No | single arg is name of [AED file](../resources/AED.md) |
| <code>&quot;</code> | `choice` | 2 | No | Add an answer |
| <code>#</code> | `waitForUser` | 0 | Yes | Wait for input |
| <code>$</code> | `label` | 1 | No | single arg is numeric label identifier, used with goto command |
| <code>&amp;</code> | [`setCamera`](script%20commands/setCamera.md) | 1 | No | Move the camera |
| <code>%</code> | `exit` | 0 | Yes | End the script |
| <code>&#x27;</code> | [`wizform`](script%20commands/wizform.md) | 3 | No | Add a fairy to the team |
| <code>(</code> | [`spell`](script%20commands/spell.md) | 3 | No | Assign a spell |
| <code>8</code> | `else` | 0 | No | [see control flow](#control-flow), sometimes refered as "item" |
| <code>)</code> | `changeWaypoint` | 2 | Yes | Change waypoint |
| <code>*</code> | [`fight`](script%20commands/fight.md) | 2 | Yes | Start a duel |
| <code>+</code> | [`lookAtPlayer`](script%20commands/lookAtPlayer.md) | 2 | Yes | Turn toward the player |
| <code>,</code> | `changeDatabase` | 1 | No | NPC changes its database row (single fb0x05 UID argument) permanently |
| <code>-</code> | [`removeNpc`](script%20commands/removeNpc.md) | 0 | No | Remove this NPC |
| <code>.</code> | `catchWizform` | 0 | Yes | Catch a fairy |
| <code>0</code> | `killPlayer` | 0 | Yes | Defeat the player |
| <code>5</code> | `tradingCurrency` | 1 | No | sets the currency item by single fb0x04 UID argument |
| <code>2</code> | `tradingItem` | 2 | No | adds a buyable item with a price (first arg) and a fb0x04 UID argument |
| <code>3</code> | `tradingSpell` | 2 | No | adds a buyable spell with a price (first arg) and a fb0x03 UID argument |
| <code>4</code> | `tradingWizform` | 2 | No | adds a buyable fairy with a price (first arg) and a fb0x01 UID argument |
| <code>1</code> | [`givePlayerCards`](script%20commands/givePlayerCards.md) | 3 | No | Give an item, spell or fairy |
| <code>B</code> | [`setupGambling`](script%20commands/setupGambling.md) | 3 | No | Add lottery outcomes |
| <code>6</code> | [`ifPlayerHasCards`](script%20commands/ifPlayerHasCards.md) | 3 | No | Check inventory or team |
| <code>@</code> | [`ifPlayerHasSpecials`](script%20commands/ifPlayerHasSpecials.md) | 2 | No | Check a special condition |
| <code>=</code> | `ifTriggerIsActive` | 1 | No | Check trigger activity |
| <code>9</code> | [`removePlayerCards`](script%20commands/removePlayerCards.md) | 3 | No | Remove inventory entries |
| <code>:</code> | `moveSystem` | 2 | Yes | Select movement mode |
| <code>?</code> | `movementSpeed` | 1 | No | Sets the movement speed to a tenth of the single numerical parameter |
| <code>;</code> | [`modifyWizform`](script%20commands/modifyWizform.md) | 2 | No | Modify the selected fairy |
| <code>&lt;</code> | `lockUserInput` | 1 | No | Control player input |
| <code>&gt;</code> | `modifyTrigger` | 3 | No | Change a trigger |
| <code>A</code> | `playAnimation` | 2 | Yes | Play an animation |
| <code>D</code> | `ifIsWizform` | 1 | No | Check fairy type |
| <code>E</code> | `startPrelude` | 0 | Yes | Start the prelude |
| <code>F</code> | `npcWizFormEscapes` | 0 | Yes | Let the NPC fairy escape |
| <code>G</code> | `dance` | 1 | No | Dance |
| <code>H</code> | `setGlobal` | 2 | No | Set a global variable |
| <code>I</code> | `beginIf_global` | 2 | No | Check a global variable |
| <code>J</code> | `talk` | 2 | No | Start a conversation |
| <code>K</code> | `goto` | 1 | No | Jump to a label |
| <code>L</code> | `gotoRandomLabel` | 2 | No | Choose a random label |
| <code>M</code> | `ask` | 3 | No | Ask a question |
| <code>N</code> | `chafferWizForms` | 3 | No | Negotiate a fairy trade |
| <code>O</code> | `setNpcType` | 1 | No | Set NPC type |
| <code>P</code> | `deployNpcAtTrigger` | 2 | No | Move an actor to a trigger |
| <code>Q</code> | `delay` | 1 | Yes | Wait |
| <code>R</code> | `gotoLabelByRandom` | 2 | No | Branch at random |
| <code>S</code> | `ifCloseToWaypoint` | 1 | No | Check distance to a waypoint |
| <code>T</code> | `removeWizForms` | 0 | No | Remove fairies |
| <code>U</code> | `ifNpcModifierHasValue` | 1 | No | Check an NPC modifier |
| <code>V</code> | `setNpcModifier` | 3 | No | Set an NPC modifier |
| <code>W</code> | `defaultWizForm` | 3 | No | Select a fairy from a group |
| <code>X</code> | `idle` | 0 | Yes | Enter idle state |
| <code>Y</code> | `ifPlayerIsClose` | 1 | No | Check distance to player |
| <code>Z</code> | `ifNumberOfNpcsIs` | 2 | No | Check NPC count |
| <code>[</code> | `startEffect` | 2 | No | Start an effect |
| <code>&#92;</code> | `setTalkLabels` | 3 | No | Set dialogue labels |
| <code>]</code> | `setCollision` | 1 | No | Set collision behavior |
| <code>^</code> | `tradeWizform` | 1 | No | Trade a fairy |
| <code>_</code> | `createDynamicItems` | 3 | No | Create dynamic items |
| <code>&#96;</code> | `playVideo` | 1 | Yes | Play a video |
| <code>a</code> | `removeNpcAtTrigger` | 1 | No | Remove NPC at trigger |
| <code>b</code> | `revive` | 0 | No | Revive |
| <code>c</code> | `lookAtTrigger` | 2 | No | Turn toward a trigger |
| <code>d</code> | `ifTriggerIsEnabled` | 1 | No | Check whether a trigger is enabled |
| <code>e</code> | `playSound` | 1 | No | Play a sound |
| <code>f</code> | `playInArena` | 2 | Yes | Play in an arena |
| <code>g</code> | `startActorEffect` | 1 | No | Start an actor effect |
| <code>h</code> | `endActorEffect` | 0 | No | End an actor effect |
| <code>i</code> | `createSceneObjects` | 1 | Yes | Create scene objects |
| <code>j</code> | `evolveWizForm` | 1 | No | Evolve a fairy |
| <code>k</code> | `removeBehavior` | 1 | No | Remove a behavior. Studio uses `removeBehaviour` |
| <code>l</code> | `unlockDoor` | 2 | No | Unlock a door |
| <code>m</code> | `endGame` | 0 | No | End the game |
| <code>n</code> | `defaultDeck` | 3 | No | Set up the default team |
| <code>o</code> | `subGame` | 3 | No | Start a minigame |
| <code>p</code> | `modifyEffect` | 3 | No | Modify an effect |
| <code>q</code> | `playPlayerAnimation` | 2 | No | Play a player animation |
| <code>s</code> | `playAmyVoice` | 1 | No | Play Amy’s voice |
| <code>r</code> | `createDynamicModel` | 3 | No | Create a dynamic model |
| <code>t</code> | `deploySound` | 2 | No | Place a sound source |
| <code>u</code> | `givePlayerPresent` | 1 | No | Give the player a present |
| <code>7</code> | `endIf` | 0 | No | End a conditional block |

## NPCs and triggers in Steam 743506 {#placement}

| Command | Target |
|---|---|
| `deployNpcAtTrigger.slot.actor` | Moves an existing actor. Use `0` for the speaker, `1` for Amy or a UID for another NPC. The destination lookup skips trigger types 3 and 8. |
| `removeNpcAtTrigger.slot` | NPC spawn slot. Removing an absent actor again can crash the game. |
| `changeWaypoint` | Use the first parameter of a type 5 trigger for a waypoint. Destination `-1` approaches Amy. |
| `ifNumberOfNpcsIs.count.uid` | Counts enabled type 3 and 8 triggers with the specified NPC UID in the current scene. Use `0` to check absence. |
| `modifyTrigger.mode.scene.slot` | Mode `0` records the change for the specified scene. Mode `1` uses the current scene and ignores `scene`. |
| `createDynamicItems.item.quantity.slot` | Item number, quantity and trigger slot. A final `-1` uses the NPC position. |
| `startEffect.kind.slot` | Types `0–3` select `e4015`, `e4017`, `e4006` and `e3002` respectively. A second argument of `-1` selects the current NPC. |

`slot` is the assigned scene trigger number. For new placements see [mod trigger references](../modding/scenes.md#links).

## Control flow

A command can suspend the script until the game resumes it. Dispatch at `0x48F211` identifies the decoded command before execution. A trace at that point cannot prove that an action finished.

On Steam build 743506, `endGame` clears the active NPC reference through `0x463FFE`. Execution can continue. Following it with dialogue and a wait can access the cleared reference at `0x464DF9`. Make `endGame` the last instruction or follow it immediately with `exit` if other branches share the script.

## Implementations

The following lists group commands by interpreter context. The base implementation handles structural commands. The lists are not an exhaustive compatibility test.

1. (NPC Init/Update) `setModel, setCamera, wizform, spell, changeWaypoint, lookAtPlayer, removeNpc, ifTriggerIsActive, moveSystem, movementSpeed,
   lockUserInput, playAnimation, startPrelude, setNpcType, deployNpcAtTrigger, ifCloseToWaypoint, ifNpcModifierHasValue,
   setNpcModifier, defaultWizform, idle, ifPlayerIsClose, setCollision, createDynamicItems, revive, lookAtTrigger`
2. (Item Use) `modifyWizform, ifIsWizform`
3. (NPC Trigger/Defeated/Victorious) `ask, say, choice, waitForUser, setCamera, changeWaypoint, fight, changeDatabase, removeNpc, catchWizform, killPlayer, tradingCurrency,
   tradingItem, tradingSpell, tradingWizform, givePlayerCards, setupGambling, ifPlayerHasCards, ifPlayerHasSpecials,
   ifTriggerIsActive, removePlayerCards, lockUserInput, modifyTrigger, playAnimation, npcWizFormEscapes, talk, chafferWizForms,
   deployNpcAtTrigger, delay, removeWizForms, ifNpcModifierHasValue, setNpcModifier, ifPlayerIsClose, ifNumberOfNpcsIs,
   startEffect, setTalkLabels, tradeWizform, createDynamicItems, playVideo, removeNpcAtTrigger, revive, ifTriggerIsEnabled,
   playSound, playInArena, endActorEffect, createSceneObjects, removeBehavior, unlockDoor, endGame, subGame, modifyEffect,
   playPlayerAnimation, playAmyVoice, createDynamicModel, deploySound, givePlayerPresent`
4. (Unused rhythm minigame) `dance`

The purely structural commands that are always available are: `else, setGlobal, beginIf_global, goto, gotoRandomLabel, gotoLabelByRandom, endIf, label, exit`

## Default scripts
There are several default scripts hidden in the executable, three of which refer to wild fairies attacking the player, the fourth one sets up some fight with 5 fairies. This last one is most likely a debug fight.

### Wild fairy attacks player (executed as NPC script 1)
```
playInArena0.0
exit
```

### Player wins a fight against a wild fairy (executed as NPC script 4)
if killed
```
???.10 //opcode yet to be known
npcWizFormEscapes
```

else if catched
```
say.2627D615.1 (do you want to catch this fairy)
choice.0.B2153621 (yes)
choice.1.2F5B3621 (no)
waitForUser
label.0
removePlayerCards.1.0.arg //arg is the item id of the sphere used
catchWizform
waitForUser
exit
label.1
npcWizFormEscapes
waitForUser
exit
```

### Player loses a fight against a wild fairy (executed as NPC script 5)
```
killPlayer
exit
```

### Debug script to test fights? (executed as NPC script 2)
```
enterWizform.0.1.1 //Viteria
enterSpell.0.0.0
enterSpell.0.1.60
enterSpell.0.2.10
enterSpell.0.3.70
setNPCType.3
enterWizform.1.15.1 //Rasrow
enterSpell.1.0.0
enterSpell.1.1.61
enterSpell.1.2.11
enterSpell.1.3.70
setNPCType.3
enterWizform.2.10.1 //Corgot
enterSpell.2.0.0
enterSpell.2.1.62
enterSpell.2.2.12
enterSpell.2.3.72
setNPCType.3
enterWizform.3.57.1 //Tinefol
enterSpell.3.0.0
enterSpell.3.1.63
enterSpell.3.2.13
enterSpell.3.3.73
setNPCType.3
enterWizform.4.4.1 //Gremor
enterSpell.4.0.0
enterSpell.4.1.64
enterSpell.4.2.14
enterSpell.4.3.74
setNPCType.3
exit
```
