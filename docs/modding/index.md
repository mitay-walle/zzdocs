# Your first ZanZarah mod {#modding-principles}

Make the Small Healing Potion restore **25 HP instead of 20**. Use the base Steam campaign `743506`, Vortex with the ZanZarah extension and [Modding Foundation](foundation.md) enabled.

## Choose one method {#source}

=== "In Studio"

    1. On [first launch](studio.md#setup), point ZanZarah Studio to the game folder containing `Data` and `System`.
    2. Open **Script IDE** in an empty project. Search for UID `23173793` and select **Small Healing Potion**.
    3. Change `modifyWizform.0.20` to `modifyWizform.0.25`. Press Ctrl+S to save the script.

        [![Search by UID and edit the healing amount](../assets/search-en.png)](../assets/search-en.png)

    4. Open **Finalize mod**. Enter `small-heal` under **Mod ID**. Check that only one line changed and click **Build mod ZIP**.

        [![Before and after the edit, 20 and 25 HP](../assets/diff-en.png)](../assets/diff-en.png)

=== "Without Studio"

    [Download small-heal.events.json](../assets/small-heal.events.json){ download }

    ~~~json title="small-heal.events.json"
    --8<-- "docs/assets/small-heal.events.json"
    ~~~

    On `ItemUsed` for item `23173793` the game [adds 5 HP](../internal/script%20commands/modifyWizform.md) before the original 20 HP heal. Change the last number in `modifyWizform.0.5` to adjust the bonus. Keep the original command and trailing `\n` in `expected`.

    Put the JSON at the root of `small-heal.zip`. This version can [stack with a second bonus](balm.md).

## Install {#install}

1. Close the game.
2. Install one of the two archives in Vortex.
3. Enable `small-heal`.
4. Click **Deploy Mods**.

## Test {#verification}

1. Launch the game.
2. Choose a conscious fairy missing at least 25 HP.
3. Use a Small Healing Potion.
4. Check that the fairy recovered **25 HP**.
