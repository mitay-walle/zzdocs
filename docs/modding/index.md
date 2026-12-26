# Your first ZanZarah mod {#modding-principles}

Make the Small Healing Potion restore **25 HP instead of 20**. Use the base campaign, Vortex with the ZanZarah extension and [Modding Foundation](foundation.md) enabled.

## Choose one method {#source}

=== "In Studio"

    1. Install [ZanZarah Studio from Nexus Mods](https://www.nexusmods.com/zanzarahthehiddenportal/mods/8).
    2. Launch Studio from [Vortex → ZanZarah → Tools → ZanZarah Studio Portable](studio.md#setup).
    3. Open **Script IDE** in an empty project. Search for [numeric UID](../resources/FBS/fb0x04.md#order) `23173793` and select **Small Healing Potion**.
    4. Change `modifyWizform.0.20` to `modifyWizform.0.25`. Press Ctrl+S to save the script.

        [![Search by UID and edit the healing amount](../assets/search-en.png)](../assets/search-en.png)

    5. Open **Finalize mod**. Enter `small-heal` under **Mod ID**. Check that only one line changed and click **Build mod ZIP**.

        [![Before and after the edit, 20 and 25 HP](../assets/diff-en.png)](../assets/diff-en.png)

=== "Without Studio"

    [Download small-heal.events.json](../assets/small-heal.events.json){ download }

    ~~~json title="small-heal.events.json"
    --8<-- "docs/assets/small-heal.events.json"
    ~~~

    On `ItemUsed` for item `23173793` the game [adds 5 HP](../internal/script%20commands/modifyWizform.md) before the original 20 HP heal. Change the last number in `modifyWizform.0.5` to adjust the bonus. Keep the original command and trailing `\n` in `expected`.

    Put the [JSON](json.md) at the root of `small-heal.zip`. This version can [stack with a second bonus](merge.md#two-mods-one-balm).

## Install {#install}

Install the ZIP you built in Vortex and enable `small-heal`.

## Test {#verification}

1. Launch the game.
2. Choose a conscious fairy missing at least 25 HP.
3. Use a Small Healing Potion.
4. Check that the fairy recovered **25 HP**.

[Installer options (FOMOD)](fomod.md)
