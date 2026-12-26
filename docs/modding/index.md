# Your first ZanZarah mod {#modding-principles}

Make the Small Healing Potion restore **25 HP instead of 20**. Use the base Steam campaign `743506`, Vortex with the ZanZarah extension and Modding Foundation enabled.

## Choose one method {#source}

=== "In Studio"

    1. Open **Script IDE** in an empty project. Search for UID `23173793` and select **Small Healing Potion**.
    2. Change `modifyWizform.0.20` to `modifyWizform.0.25`. Press Ctrl+S to save the script.

        [![Search by UID and edit the healing amount](../assets/search-en.png)](../assets/search-en.png)

    3. Open **Finalize mod**. Enter `small-heal` under **Mod ID**. Check that only one line changed and click **Build mod ZIP**.

        [![Before and after the edit, 20 and 25 HP](../assets/diff-en.png)](../assets/diff-en.png)

    The resulting `small-heal-1.0.0.zip` replaces the entire [item](../resources/FBS/fb0x04.md) use script. If two mods replace it, the last one in Vortex wins.

=== "Without Studio"

    [Download small-heal.events.json](../assets/small-heal.events.json){ download }

    ~~~json title="small-heal.events.json"
    --8<-- "docs/assets/small-heal.events.json"
    ~~~

    On `ItemUsed` for item `23173793` the game [adds 5 HP](../internal/script%20commands/modifyWizform.md) before the original 20 HP heal. Change the last number in `modifyWizform.0.5` to adjust the bonus. Keep the original command and trailing `\n` in `expected`.

    Put the JSON at the root of `small-heal.zip`. This version can [stack with a second bonus](balm.md).

## Install and test {#install}

Close the game. Install **one** of the archives in Vortex, enable it and click **Deploy Mods**. Disable other potion mods for this test.

**Test.**{#verification} Use a Small Healing Potion on a fairy with 30 out of 60 HP. Expect **55 out of 60**. Disable the mod, deploy again and reload the same save from before the heal. Expect **50 out of 60**.

[Mod with save data →](saves.md) · [Two mods, one balm](balm.md) · [Principles](principles.md)
