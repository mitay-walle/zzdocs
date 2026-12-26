# Logging {#logging}

The ZanZarah extension records sessions automatically when you launch through Vortex. Session logging works without Studio or Modding Foundation.

## After a crash {#reports}

1. Select **Game logs** in the Vortex notification.
2. Match the crash time to the current session. Open **Technical details** for the module, address and call stack.
3. Select **Open logs folder**. Vortex exports `Crash-*.txt` reports and `Vortex-*` log snapshots to `System\Logs`. If that folder is unavailable, check `%LOCALAPPDATA%\Vortex\ZanZarah\Logs`.

## Log files {#files}

Paths starting with `System` are relative to the game folder. Available logs depend on installed components.

| File | Contents |
|---|---|
| `System\Trace_*.log` | Engine exception and call stack |
| `System\ZanCommands.log` | Executed commands, script lines and retreat trigger |
| `System\ZanState.log` | [Mod data](saves.md) load and save events, slot and result |
| `System\ZanUI.log` | UI diagnostics |
| `System\ZZVideo.log` | Video playback |
| `System\ReShade.log` | ReShade and effect loading |

The Vortex journal is at `%LOCALAPPDATA%\Vortex\ZanZarah\runtime.jsonl`. Check `runtime.jsonl.1` if the session started before the last rotation.

## Command history in Studio {#commands}

Open **Script IDE** in [ZanZarah Studio](studio.md).

| Shortcut | Action |
|---|---|
| `Ctrl+Alt+F8` | Show the latest crash with up to five preceding steps when available |
| `Ctrl+Alt+End` | Refresh the history and jump to the last command |
| `Ctrl+Alt+←` / `Ctrl+Alt+→` | Step backward or forward through the commands |

Commands from different NPCs can interleave. Match the script and line to [known crash cases](crashes.md). Remove personal paths and usernames before sharing an excerpt.
