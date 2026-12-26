# Two mods, one balm {#two-mods-one-balm}

The small balm heals 20 HP. Two mods add 5 and 10 HP for a total of **35 HP**.

## Create the second mod {#source}

1. Disable the Studio replacement. Enable the [first mod](index.md) from the “Without Studio” tab. Copy [its source](../assets/small-heal.events.json){ download } to `extra-heal.events.json`.
2. Change only the two values below. Leave `expected` unchanged because both mods check the original balm.

| Field | First mod | Second mod |
|---|---|---|
| `modId` | `small-heal` | `extra-heal` |
| `commands[0]` | `modifyWizform.0.5` | `modifyWizform.0.10` |

Zip the second file separately as `extra-heal.zip`. Install, enable and deploy it in Vortex.

## Result {#result}

With `small-heal` first in Vortex, the [healing script](../internal/script%20commands/modifyWizform.md) looks like this. The original command runs once.

~~~text
;.0.5
;.0.10
;.0.20
~~~

Use the same conscious fairy missing at least 35 HP. After each change, deploy and reload the save from before the heal.

| Enabled mods | Healing |
|---|---:|
| Both in either order | 35 HP |
| Only `extra-heal` | 30 HP |
| Only `small-heal` | 25 HP |
| Neither | 20 HP |

If both mods replace the entire item script, the last replacement wins in Vortex. Here both bonuses apply because each mod subscribes to `ItemUsed`.
