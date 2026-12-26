# Your first ZanZarah mod {#modding-principles}

Make a small balm restore **25 HP instead of 20**. Your mod adds 5 HP when the player uses the item. The original healing script still runs.

Use the base Steam campaign `743506`, Vortex with the ZanZarah extension, and **ZanZarah Modding Foundation** enabled. Close the game and disable other mods that change the balm.

## 1. Create the file {#source}

Paste the code into Notepad. Save it as `small-heal.events.json` in a folder outside the game. Choose “All files” and UTF-8 to avoid a `.txt` extension. You can also [download the source](../assets/small-heal.events.json){ download }.

~~~json title="small-heal.events.json"
--8<-- "docs/assets/small-heal.events.json"
~~~

`ItemUsed` fires when the player uses an [item](../resources/FBS/fb0x04.md). The `uid` selects the small balm. The last number in `modifyWizform.0.5` sets the [extra healing](../internal/script%20commands/modifyWizform.md). Leave `expected` unchanged. The compiler checks it against the original script.

## 2. Install with Vortex {#install}

1. Right-click the file itself and compress it into `small-heal.zip`. Opening the ZIP should show `small-heal.events.json` at the top level.
2. Select ZanZarah in Vortex. Open **Mods** and drag the ZIP into the install area at the bottom.
3. Enable `small-heal`, click **Deploy Mods** and wait for deployment to finish.

## 3. Test the balm {#verification}

Load a save with a small balm. Choose a conscious fairy missing at least 25 HP. A fairy starting at 30 out of 60 HP should reach **55 out of 60** after one balm.

Close the game, disable `small-heal` and deploy again. Reload the same save from before the heal. This time the fairy should reach **50 out of 60**.

If the compiler reports an `expected` mismatch, check the campaign and other item mods. This example requires the original 20 HP script.

[Next lesson. Two mods, one balm →](balm.md) · [Modding principles](principles.md)
