# Mod JSON format {#json}

## Which file goes in the ZIP {#files}

| Path inside the ZIP | Purpose |
|---|---|
| `small-heal.events.json` | [Add 5 HP](#handlers) to the original heal. |
| `small-heal.zan.json` | [Replace the potion script](#scripts) in Studio. The same format can combine tables, events and scenes. |
| `balm-icon.zan.json` | [Replace the icon](#icons). Place the sprite at `icons/balm.png`. |

Each row is a separate example. Place **one** JSON file at the root of the ZIP. Vortex also recognizes `.zanmod.json`.

In [Studio](studio.md#review), open **Finalize mod**. **Mod ID** sets `modId`. For the `small-heal` project, **Build mod ZIP** creates `small-heal-1.0.0.zip`.

[![Finalize mod · small-heal](../assets/studio-export-en.jpg){ width="340" loading="lazy" }](../assets/studio-export-en.jpg)

If **Project files** includes additional files, Studio can place the changes in `Configs/ZanMerge/small-heal.json`. Keep the exported ZIP structure intact.

## Mod fields {#root}

| Field | Type | Purpose |
|---|---|---|
| `version` | integer | Format version. Use `1`. |
| `modId` | string | Unique mod name such as `small-heal`. Keep it stable across releases. |
| `release` | string | Mod release. Defaults to `1.0.0`. |
| `requires` | object | [Dependencies](merge.md#patch) and minimum versions, e.g. `{"forest":"1.0.0"}`. |
| `identityVersion` | integer | Set to `1` for [string IDs](records.md#mod-id) on new records. |

Use lowercase Latin letters, digits, dots and hyphens in `modId`. Start with a letter or digit. Limit the ID to 64 characters, or 57 with `state` or `quest.defeat`.

## JSON sections {#sections}

| Task | Fields |
|---|---|
| Events and quests | [`handlers`](#handlers) · [`handlers[].quest`](#quest) · [`state`](#state) |
| Replace a script | [`scripts`](#scripts) |
| FBS tables | [`database`](#database) |
| Portraits and icons | [`icons`](#icons) · [`iconLayouts`](#iconlayouts) · [`fairyBook`](#fairybook) |
| Locations and objects | [`worlds`](#worlds) · [`scenes`](#scenes) |
| Textures and sound | [`assets`](#assets) |
| Translation and artwork | [`translation`](#translation) · [`renderedText`](#renderedtext) |

## Subscription `handlers[]` {#handlers}

The [first mod without Studio](index.md#source) needs `version`, `modId` and `handlers`.

[Download small-heal.events.json](../assets/small-heal.events.json){ download }

~~~json title="small-heal.events.json"
--8<-- "docs/assets/small-heal.events.json"
~~~

| Field | Type | Purpose |
|---|---|---|
| `event` | string | The [event](events.md) determines which commands are allowed. `ItemUsed` fires on item use. |
| `uid` | string | [Vanilla UID](records.md#identity) as eight uppercase hexadecimal digits. |
| `expected` | string | [Original script](events.md#expected) including `\n` line endings. A mismatch stops the build. |
| `commands` | string[] | Commands in execution order. Here `modifyWizform.0.5` adds 5 HP. Supply at least one command unless using `quest`. |
| `order` | integer | Vortex sets [mod order](merge.md#two-mods-one-balm) at deployment. In the standalone event compiler lower numbers run first. Default `0`. |
| `when` | object | `NpcInteraction` condition. `item` is the [item number](../resources/FBS/fb0x04.md#order). `amount` ranges from 1 to 999 and defaults to 1. The player keeps the item. |
| `quest` | object | [Stages and reward](#quest) for `NpcInteraction`. |

Each `event` and `uid` pair must be unique within the mod.

## Quest `handlers[].quest` {#quest}

| Field | Type | Purpose |
|---|---|---|
| `from, to` | integer | For one NPC, set the current stage `from` and next stage `to`. Use `0 ≤ from < to ≤ 255`. |
| `reward` | object | The reward `{"item":0,"amount":1}` grants one small potion. Required with `defeat`. |

For a [quest with an opponent](events.md#linked), replace `from` and `to` with these fields.

| Field | Value in the [example](events.md#reward) |
|---|---|
| `key` | `"tiralin"`, the [saved stage](saves.md#rules) key |
| `scene`, `trigger` | Scene `232` and spawn point `14` for the Swamp Goblin |
| `defeat.uid` | `"7982B534"`, Seamus’s UID |
| `defeat.scene`, `defeat.trigger` | Scene `231` and spawn point `55` for Seamus |
| `defeat.expected` | Seamus’s original `Defeated` script |

## Save rule `state[]` {#state}

| Field | Type | Purpose |
|---|---|---|
| `event` | string | `NewGame`, `LoadGame` or `Saving`. |
| `key` | string | Mod variable name. The quest stage key is read-only. |
| `set, add` | integer | Choose one operation. `set` assigns a value, `add` increments it. |
| `when` | object | Optional condition. `{"key":"tiralin","equals":3}` means the [reward was collected](saves.md#rules). |

## Script replacement `scripts[]` {#scripts}

In **Script IDE**, select item `23173793` and its use script. For a 25 HP heal, enter the total of 25 in `source`. An event handler would only need the 5 HP bonus.

[![Script IDE · small-heal](../assets/search-en.png){ width="340" loading="lazy" }](../assets/search-en.png)

~~~json title="small-heal.zan.json"
{
  "version": 1,
  "modId": "small-heal",
  "scripts": [{
    "id": "4-23173793-4",
    "expected": ";.0.20\n",
    "source": "modifyWizform.0.25\n"
  }]
}
~~~

| Field | Type | Purpose |
|---|---|---|
| `id` | string | Table, UID and field number. `4-23173793-4` targets the small potion’s use script. |
| `expected` | string | Original script in native opcodes. |
| `source` | string | Complete [replacement script](../internal/Scripts.md). |

## Tables `database` {#database}

In **Database → Fairies**, the fairy row supplies `uid` and the health column gives `key: "hp"`. This `changes` entry [raises Blumella’s HP](merge.md#fields) from 280 to 290.

[![Database · Fairies](../assets/studio-database-en.jpg){ width="340" loading="lazy" }](../assets/studio-database-en.jpg)

~~~json title="database.changes[]"
{"db":1,"uid":"57A6D0A0","key":"hp","expected":280,"value":290}
~~~

| Field | Type | Purpose |
|---|---|---|
| `lang` | string | Table encoding. `en` for Windows-1252, `ru` for Windows-1251. |
| `changes` | array | For a [field edit](merge.md#patch), `db` identifies the table, `uid` the row, `key` the field, `expected` the original value and `value` the replacement. |
| `add` | array | [New records](records.md#mod-id) in the table. |
| `sequence` | array | `db` identifies the table, `sha256` checks the original, `remove` lists deleted UIDs and `order` sets UID order. |

| Field | Value |
|---|---|
| `add[].db`, `uid` | Table number and new record UID. [Record types and IDs](records.md#mod-id). |
| `add[].template` | Template UID from the same table. |
| `add[].values` | Fields to override on the template, e.g. `{"text":"Hidden grove"}` for table 2. |

## Sprites `icons[]` {#icons}

In **Database**, select a record and replace its image. For the [small potion](atlases.md#item), place `balm.png` in the `icons` folder next to the JSON.

~~~json title="icons[]"
{"db":4,"uid":"23173793","file":"icons/balm.png"}
~~~

| Field | Value |
|---|---|
| `db`, `uid` | [Vanilla UID](records.md#identity) and table. `1` fairy, `3` spell, `4` item. |
| `file`, `hd` | Use `icons/name.png`. Optional `hd` is available for spells and items. |
| `sheet`, `frame` | For a symbol, specify the atlas and zero-based index, e.g. `CLS000` and `1`. For a new symbol use `uid` instead of `frame`. |
| `body`, `size` | For an NPC face (`db: 5`), provide the body name and a size of `60` or `180`. Target a `uid` or a `frame` from 0 to 43. |

## Extra frames `iconLayouts[]` {#iconlayouts}

| Field | Value |
|---|---|
| `db`, `count` | `3` or `4`. Include a matching table entry in `icons`. Frame count ranges from 1 to 1024. |
| `extras[].slot` | Unique index from `0` to `count - 1`. |
| `extras[].from`, `file` | Supply either the original frame index or a PNG path. |

## Fairy book `fairyBook[]` {#fairybook}

In **Database → Fairy book**, select the fairy by `uid`. Set `frame` to `"normal"`, `"crown"` or a specific tile number from 0 to 152.

[![Database · Fairy book](../assets/studio-book-en.jpg){ width="340" loading="lazy" }](../assets/studio-book-en.jpg)

## New locations `worlds[]` {#worlds}

Add a location in **Finalize mod → Project files**. Open it in **3D Scene** to place objects. [Location and trigger references](scenes.md#links).

~~~json title="worlds[]"
{"type":"scene","localId":"town","number":4001,"template":"sc_2411"}
~~~

| Field | Value |
|---|---|
| `type` | `scene` for a location or `arena` for a duel arena. |
| `localId`, `number` | Stable name and preferred number. Vortex can assign another number on conflict. |
| `template` | Source scene name without `.scn`. Studio writes `embedded` for an embedded copy. |
| `encoding`, `data` | For `embedded`, Studio uses `deflate` compression and stores the scene in Base64. |

## Scene edits `scenes[]` {#scenes}

Move a model in **3D Scene**. Studio writes its position to `models[].values.position`. Moving a trigger changes `edits[].value.position`.

[![3D Scene](../assets/studio-world-en.jpg){ width="340" loading="lazy" }](../assets/studio-world-en.jpg)

| Field | Value |
|---|---|
| `name`, `sha256` | Scene name without extension, e.g. `sc_2411`, and the original SCN checksum. |
| `edits[].key` | `12:0` identifies the first trigger numbered 12, `12:1` the second. |
| `edits[].value` | Complete [trigger record](../resources/SCN/SCN_Trigger.md). Its `id` matches the number in `key`. Use `null` to delete it. |
| `edits[].before` | Key of the existing trigger to insert the new one before. |
| `models[].section`, `key` | `Models_v3` or `FOModels_v4` and the [model key](scenes.md#merge). |
| `models[].values` | Changed model fields such as `position`, `direction`, `name` or `color`. |
| `models[].add`, `remove` | Use `add: true` for a new model or `remove: true` to delete an existing one. |
| `objects[]` | `section` and `key` identify an object. `record` stores its bytes in hexadecimal. |

## Resource patches `assets[]` {#assets}

| Field | Value |
|---|---|
| `name`, `expected` | Path starting with `Resources/` and the source file’s SHA-256. |
| `runs` | For BMP and DDS, pairs of byte offsets and new data in Base64. |
| `audio` | For WAV, the complete file in Base64 instead of `runs`. |

## Translating another mod with `translation` {#translation}

In **Localization**, find names and descriptions under **Strings** and NPC lines under **Dialogue**. A separate translation pack has only `version`, its own `modId` and `translation` at the top level.

[![Localization · Strings](../assets/studio-locales-en.jpg){ width="340" loading="lazy" }](../assets/studio-locales-en.jpg)

| Field | Value |
|---|---|
| `target`, `language` | Target mod ID and interface language, e.g. `forest` and `ru`. |
| `strings` | Translations by string ID, e.g. `{"forest:text:grove":"Hidden Grove"}`. Dialogue uses the `dialogue` type. |
| `sourceSha256` | Checks the mod’s original text. |
| `baseSha256` | Base table checksums keyed by table numbers `2` and `6`. |
| `stringsSha256` | Checksum of sorted key and translation pairs. Rebuild the catalog after editing. |

## Artwork labels with `renderedText` {#renderedtext}

Select a language and texture in **Localization → Project artwork**. [Deployment rendering](localization.md#artwork) uses a separate source with `version`, `modId` and `renderedText`.

| Field | Value |
|---|---|
| `whenEnabled` | Mod ID that must be enabled to use this artwork. |
| `language`, `locales` | Language and per-language catalogs. A missing catalog falls back to `en`. |
| `strings`, `glyphs` | Labels by key and glyph data for individual characters. |
| `layouts`, `fallbackLayouts` | Texture layouts and defaults for missing entries. |
