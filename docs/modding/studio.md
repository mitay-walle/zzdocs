# ZanZarah Studio

## First launch {#setup}

1. Install [ZanZarah Studio from Nexus Mods](https://www.nexusmods.com/zanzarahthehiddenportal/mods/8) through Vortex.
2. In Vortex, select **ZanZarah** and open **Tools**.
3. Click **▶** to the right of **ZanZarah Studio Portable**.

    [![Vortex Tools and the ZanZarah Studio Portable launch button](../assets/vortex-studio.png)](../assets/vortex-studio.png)

Vortex passes the game path automatically. If you run `Studio.exe` directly, select the ZanZarah folder containing `Data` and `System`.

## Studio windows {#windows}

<div class="zz-gallery" markdown="1">

[![3D Scene](../assets/studio-world-en.jpg)](../assets/studio-world-en.jpg)
**3D Scene**<br>
Select an object in a [scene](scenes.md) to edit its placement or open an NPC script.

[![Database](../assets/studio-database-en.jpg)](../assets/studio-database-en.jpg)
**Database**<br>
Compare HP, speed and evolution in the [fairy table](../resources/FBS/fb0x01.md). [Create a fairy from a template](records.md#fairy).

[![Fairy book](../assets/studio-book-en.jpg)](../assets/studio-book-en.jpg)
**Fairy book**<br>
Find a fairy by name or UID. Choose the tile shown before capture. A boss crown changes only the artwork.

[![Script IDE](../assets/studio-scripts-en.jpg)](../assets/studio-scripts-en.jpg)
**Script IDE**<br>
Select an event and edit its [commands](../internal/Scripts.md#commands). The right pane shows the selected command’s arguments.

[![Localization](../assets/studio-locales-en.jpg)](../assets/studio-locales-en.jpg)
**Localization**<br>
Compare [translations](localization.md) by key and filter for missing strings.

[![Finalize mod](../assets/studio-export-en.jpg)](../assets/studio-export-en.jpg)
**Finalize mod**<br>
Review changes against the original, set `modId` and build the Vortex ZIP.

</div>

## Review before export {#review}

In **Finalize mod**, blue marks your edits, purple marks other mods and yellow marks overlaps on the same field or event. Open **Deployment** to inspect the last deployment and handler order.

[First mod](index.md) · [Deployment and saves](saves.md#inspect) · [Command history](logging.md#commands) · [Debugging](logging.md#debug) · [Crashes](crashes.md)
