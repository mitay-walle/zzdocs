# Modding principles {#modding-principles}

Players should be able to combine mods, change their order and disable one without losing the others. These are design principles for the ZanZarah mods, Vortex extension and Modding Foundation developed alongside this reference.

## One owner per feature {#ownership}

| Task | Owner |
| --- | --- |
| Discover the installation, fix startup on a clean game and deploy files | Vortex extension |
| Share an engine event, window or save service across mods | Modding Foundation |
| Choose behavior, rewards, artwork or defaults | Individual mod |
| Create, validate, edit and export a project | ZanZarah Studio |

When two mods need the same engine hook, implement it once in the shared component. Each mod declares its dependency and supplies its own behavior. Installing the shared component alone should leave game balance and optional features unchanged.

## Change only the data you own {#composition}

Select the **base campaign** first. When a campaign replaces tables, verify record UIDs and expected values against that campaign. A quest for an existing NPC can change a single [event](../resources/FBS/fb0x05.md) and add dialogue. Replacing the whole table would affect other characters.

- For supported formats, Vortex combines independent field, pixel and audio clip edits at deployment. Mod order decides which conflicting edit to the same field wins.
- Compatible event subscriptions can run together. In the [small balm example](balm.md), both bonuses run before the original healing command.
- Whole-file replacements follow separate rules. If the format lacks a merger, check the winning file and document incompatibilities.

## Keep identities and progress stable {#identity}

Keep `modId` and local identifiers stable after release. For example, `forest:fairy:abcde000` identifies a fairy owned by `forest`. Another mod can use the same local number under its own name.

A row UID, a fairy's packed [CardId](../internal/CardId.md) and its inventory instance index serve different purposes. Reordering portraits should never change the species of a saved fairy.

Use the Foundation state service for character variables. It keeps them in `_NNNN.zmod` beside the [DAT save](../resources/DAT.md). Installation preferences live separately in `ZanGlobals.zmod`. Provide a migration when changing schemas. Disabling a mod does not undo a reward or automatically restore an NPC removed from a save.

## Separate language from behavior {#localization}

Give names, dialogue and setting labels localization keys. Authors select references and see resolved text in their chosen language. Check who shares a line before editing it. To change one speaker's reply, create a [dialogue record](../resources/FBS/fb0x06.md) and update only the relevant [say](../internal/script%20commands/say.md) instruction.

Give each setting a stable key and default. Preserve explicit player choices across updates. Report the key and both mod names when preferences conflict.

## Verify the entire path {#verification}

1. Create the change in Studio, save the project, reopen it and export the archive. Check another language.
2. Install the archive alongside an independent mod through Vortex. Inspect the deployed files.
3. Verify the effect in play, save and reload the character. For incompatible inputs, report the mod, record, field and repair before launch.
4. Disable one mod and deploy again. Check that the other contribution survives.

[Explore the two-mod example →](balm.md){ .md-button }
