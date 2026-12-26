# Logging {#logging}

The ZanZarah extension records sessions automatically when you launch through Vortex.

## After a crash {#reports}

1. Select **Game logs** in the Vortex notification.
2. Match the crash time to the current session. Open **Technical details** for the module, address and call stack.
3. Select **Open logs folder**. Vortex exports `Crash-*.txt` reports and `Vortex-*` log snapshots to `System\Logs`. If that folder is unavailable, check `%LOCALAPPDATA%\Vortex\ZanZarah\Logs`.

## Log files {#files}

Paths starting with `System` are relative to the game folder.

| File | Contents |
|---|---|
| `System\Trace_*.log` | Engine exception and call stack |
| `System\ZanCommands.log` | Executed commands, script lines and retreat trigger |
| `System\ZanState.log` | [Mod data](saves.md) load and save events, slot and result |
| `System\ZanUI.log` | UI diagnostics |
| `System\ZZVideo.log` | Video playback |
| `System\ReShade.log` | ReShade and effect loading |

The Vortex journal is at `%LOCALAPPDATA%\Vortex\ZanZarah\runtime.jsonl`. Check `runtime.jsonl.1` if the session started before the last rotation.

Each [placeholder](saves.md#inspect) produces one `missing-resource` warning per deployment. The `id` field holds the full string ID and `uid` holds the game UID.

## Sample session {#session}

[Full Vortex session log](../assets/session.jsonl){ download } · [Crash report](../assets/Crash-session.txt){ download }

One launch, 17 records in `runtime.jsonl`. Local paths are anonymized. Vortex uses UTC. This report uses UTC+3.

**`ZanState.log`** · The inventory check passed for slot `0`.

~~~text
2026-12-20 03:46:39 event=6 slot=0 inventory verified
~~~

**`runtime.jsonl`** · Vortex found `Trace_0.log` after the game exited.

~~~json
{"time":"2026-12-20T00:46:55.839Z","event":"crash-check","since":1797727551604,"traces":["Trace_0.log"],"events":[]}
~~~

**`Crash-session.txt`** · The last commands match `script-context.steps` at the end of the log.

~~~text
03:46:46.204 · gotoRandomLabel.2.0 · Line 3 · 14282242
03:46:46.204 · moveSystem.0.3 · Line 2 · 14282242
~~~

The last command was `moveSystem.0.3` on line 2 of script `14282242`. The report does not establish the cause of the crash.

## Command history in Studio {#commands}

Open **Script IDE** in [ZanZarah Studio](studio.md).

| Shortcut | Action |
|---|---|
| `Ctrl+Alt+F8` | Show the latest crash with up to five preceding steps when available |
| `Ctrl+Alt+End` | Refresh the history and jump to the last command |
| `Ctrl+Alt+←` / `Ctrl+Alt+→` | Step backward or forward through the commands |

Commands from different NPCs can interleave. Match the script and line to [known crash cases](crashes.md). Remove personal paths and usernames before sharing an excerpt.

## Debug a script in Studio {#debug}

1. In **Script IDE**, open the installed script and press **F9** on the target line.
2. Launch the game. In Studio, click the bug icon to open the debug toolbar and press **F5**.
3. Trigger the event in game. **F10** follows execution to the next command in the same VM, including jumps. **F5** resumes execution.
4. Press **Shift+F5** to detach and resume the game.

A hollow circle marks a breakpoint in a draft. Install the build containing that script and reopen Studio. Identical scripts share breakpoints.
