# Localizing a mod {#localization}

In Studio, click **+** beside a name or dialogue line. Pick an existing string or create a translation. The object stores a reference to the string.

| Localization tab | Content |
|---|---|
| Strings | [Names, descriptions and interface text](../resources/FBS/fb0x02.md) |
| Dialogue | [NPC dialogue](../resources/FBS/fb0x06.md) and speaker |
| Mod strings | Mod setting labels |
| Subtitles | Cue text, start and end in milliseconds |

In **Languages**, select the interface and dialogue languages. Empty cells appear in amber. Editing a shared string changes every object that references it. Create a separate entry for a unique name.

## Translate a setting {#settings}

`weather.json` adds a toggle under **Settings → Mods → Other**. The `weather` mod implements the rain effect.

~~~json title="Configs/ZanUI/Settings/weather.json"
[{"id":"rain","en":"Rain","enabled":true}]
~~~

~~~json title="Configs/Localization/weather/en.json"
{"rain":"Rain"}
~~~

~~~json title="Configs/Localization/weather/ru.json"
{"rain":"Дождь"}
~~~

Keep the `rain` key in every language. For `ru-ru`, Foundation tries `ru-ru → ru → en`. Use the `enabled` default until the first change, then read `0` or `1` from `Configs/mod.weather.rain.cfg`.

## Window tooltip {#tooltip}

In **Window Designer**, select a control and enter `@rainHelp` in `tooltip`. In **Edit catalog**, add `rainHelp` for each language. Click **Test** and hover over the control.

## Text in images {#artwork}

Supply a text-free template, layout and keyed translations. At deployment Foundation renders the selected language with the final game data. See the [elemental effectiveness chart](atlases.md#balance).
