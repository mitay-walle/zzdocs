# Combat and latency {#combat}

In the Steam `743506` spell path examined here, the host decides damage. The guest can see a cast before learning whether it hit. Multiplayer Support changes [how messages travel](protocol.md#messages) and measures latency. It leaves the game's hit rules intact.

## Three different times {#clocks}

| Quantity | What it measures |
| --- | --- |
| [WebRTC RTT](connection.md#indicator) | Time from sending a probe to receiving its echo from the other game. A probe goes out roughly every 75 ms. |
| Network clock | The original `HCNetR.dll` halves a ping round trip at `0x1000738A` and uses that estimate in clock synchronization. The scoreboard smooths its own reading. The exact conversion to **Your Ping** is still unverified. |
| Snapshot age | Difference between the game's network time and the timestamp of a remote movement update. It changes between updates even on a stable connection. |

A 300 ms round trip does not imply a 300 ms snapshot age. Use the same metric on both sides when comparing connections.

## Movement prediction {#movement}

For snapshots up to 300 ms old, the original movement code at `0x4C93E0` projects the position forward by `0.7 × age in seconds × velocity`. It uses a different branch for older data. The game also smooths position and angle corrections.

For example, at 10 world units per second, a snapshot aged 100 ms receives a forward correction of 0.7 units. Adding another generic half-ping correction could push the fairy too far.

## How hits reach the guest {#hits}

1. The host resolves the target. If a remote shooter has no current target, the host can reuse a valid target from the guest's state when that record is **less than 300 ms** old.
2. The host applies the spell to the active fairy. The health writer is at `0x439643`.
3. On the guest, message `0x17` plays the cast effect. Local damage is disabled on this playback path.
4. Message `0x11` carries health separately. Defeat is handled separately again.

These paths show movement prediction and a fallback for target selection. No replay of historical hitboxes was found in the inspected code. Other spells and modes may use different paths. The mod adds no rewind or predicted damage.

## Does the host have an advantage? {#host-advantage}

The host had a **timing advantage** in paired moving-target tests. When both shots hit, the host registered its own hit earlier and saw the result earlier. The difference in hit counts was too small to establish an accuracy advantage.

The diagnostic test used two local game processes with WebRTC and added half the requested delay in each direction. The round-trip settings were 0, 50, 100, 150, 200 and 300 ms. Zero means no added delay. The shooters swapped roles, used the same fairy and spell and held their aim fixed while the target dodged sideways.

For registration, compare the time from release to the health change **on the host** for both shots. For feedback, compare the health change **on each shooter's own PC**. A change in memory can precede the next frame. This experiment does not measure internet jitter, packet loss or win rates.
