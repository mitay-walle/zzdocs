# Connection problems {#connection}

Check the last step that worked. Opening the original server list, getting a code and reaching the arena test different parts of the connection.

## Before a code appears {#directplay}

If the original Multiplayer screen fails, check **DirectPlay** on both PCs. In Vortex, open **Mods → Multiplayer Support → Diagnostics** to check the 32-bit DirectPlay interface, TCP/IP provider, local files and UDP. Choose **Install / Repair → Open Windows Features** to [enable DirectPlay in Windows 10 or 11](https://pcsupporthub.com/en/windows/directplay-windows-10-11.html). Windows asks you to enable the component manually.

If the list opens but both online buttons are missing, [check the two mods](index.md#setup). After deployment the game folder should contain `System/MultiplayerSupport/Multiplayer.dll` and `System/ZanUI.dll`.

If the menu shows the wrong IPv4 address, close the game, choose the local adapter in Vortex and click **Apply**. This preference applies to all profiles. **Auto** restores automatic selection. The choice affects the address shown in the menu and local checks. WebRTC chooses its own route.

## After entering a code {#room-errors}

| Message | What to do |
| --- | --- |
| Room server unavailable | Check [PeerJS service status](https://status.peerjs.com/) and access to `0.peerjs.com` over TCP 443. |
| Check the room code | Copy the current invitation again. Confirm all ten characters before pressing Enter. |
| Room code expired | Ask the host for a new invitation. |
| Waiting for the host... | Ask the host to click **Create** and choose a save. The code alone does not create the native session. |
| Direct connection failed | Try a different network on one PC, such as a phone hotspot. A code can work even when [direct UDP](protocol.md#handshake) fails. There is no relay fallback. |
| Versions do not match | Compare the game build and mod versions on both PCs. If they match, check the local DirectPlay interface and deployment. The same message can appear when the local adapter fails to attach. |
| Connection lost | Wait for the game to return to the server list, then [start a new session](#rejoin). |

## During a fight {#indicator}

A healthy connection leaves the warning icon hidden. Hold **Tab** to see the WebRTC measurements above the arena. The original **Your Ping** value uses [a separate calculation](combat.md#clocks).

[![Scoreboard and network panel showing the WebRTC round trip and history](../assets/multiplayer-tab.png){ loading=lazy }](../assets/multiplayer-tab.png)

**RTT** is the time to the other player and back, reported as the median of up to nine replies. **P95** is the 95th percentile over the last 32 replies or the available samples. A low RTT with a much higher P95 suggests occasional delays. The graph spans 0 to 400 ms.

| Warning | Appears | Clears |
| --- | --- | --- |
| Two amber bars | RTT reaches 120 ms | Below 100 ms |
| One red bar | RTT reaches 220 ms | Below 190 ms |
| Red cross | Channel closed or no reply for 1.5 s | Replies resume on a working channel |

The bars need five samples. The cross can appear sooner. A short interruption can clear before the game declares a disconnect.

## After a disconnect {#rejoin}

The original game may say **You were kicked out of the game!** when the host exits. This message alone does not identify the cause.

1. Wait for the server list and its buttons to reappear. Avoid pressing **Esc** while the notice is closing.
2. Have the host [create a new room](index.md#host).
3. [Join with the new code](index.md#join) from the same running game.

This starts a fresh duel. The old score and match state do not carry over.
