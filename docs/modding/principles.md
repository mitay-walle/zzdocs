---
hide:
  - toc
---

# Modding principles {#modding-principles}

1. **One owner per feature.**{#ownership} Vortex installs and combines mods, [Foundation](foundation.md) shares services, [Studio](studio.md) edits projects. Mods supply balance and content.
2. **Minimal edits.**{#composition} Check the base campaign. Change [one field](merge.md#fields) or subscribe to an [event](events.md). Leave unrelated records untouched.
3. **Stable IDs.**{#identity} Keep [`modId` and `localId`](records.md#mod-id) across updates. Use [Foundation](foundation.md) for character progress in `_NNNN.zmod` and preferences in `ZanGlobals.zmod`.
4. **Localize by key.**{#localization} Store names, [dialogue](../resources/FBS/fb0x06.md) and labels in the [language catalogue](localization.md). Preserve player preferences on update.
5. **Check compatibility.**{#verification} Rebuild, deploy alongside another mod, play and reload a save. Disable one mod and check that the other still works.

[Example of two mods changing one balm →](merge.md#two-mods-one-balm)
