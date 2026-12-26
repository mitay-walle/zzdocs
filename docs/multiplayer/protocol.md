# Network protocol {#protocol}

In Steam build `743506`, `zanthp.exe` uses `System/HCNetR.dll` to obtain the 32-bit `IDirectPlay4A` interface. Both LAN play and Multiplayer Support 0.5.0 start there. Only the [online buttons](index.md#host) opt into WebRTC.

## From a code to a duel {#handshake}

1. The host registers a ten-character invitation with [PeerJS Cloud](https://peerjs.com/server/cloud). Both games use secure WebSockets at `0.peerjs.com:443`.
2. The guest uses the code to send a WebRTC offer. The host answers. After registration, the host waits up to 295 seconds for the offer and the guest up to 35 seconds for the answer.
3. Cloudflare STUN at `stun.cloudflare.com:3478` helps each game discover its public UDP address. WebRTC tests possible routes using ICE and selects a direct pair.
4. Once the data channels open, the games close their signaling sockets. The host advertises the session created in the original menu. The guest sees one row in the browser.
5. The players join the original lobby and confirm readiness. The match runs directly between the two games. The invitation timeout no longer applies.

The code locates a peer. It does not verify identity. The signaling service and the other player can see network addresses. Keep codes and connection reports private. Neither PeerJS nor STUN carries the duel. The release rejects TURN relay routes, so [some networks cannot connect](connection.md#room-errors).

## What changes in the game {#ownership}

| Component | Responsibility |
| --- | --- |
| Original game | Save selection, lobby, arena, fairy movement, [hit registration](combat.md#hits) and score. |
| Vortex extension | DirectPlay diagnostics, local IPv4 preference and layout adjustments to the server list, lobby, chat and controls. |
| [Modding Foundation](../modding/foundation.md) | Calls the managed interface through `ZanManagedOverlay`. ZanUI supplies the drawing surface and input. |
| `Multiplayer.dll` | Displays the invitation controls and [connection indicator](connection.md#indicator). Text is available in English, Russian and Ukrainian. |
| `ZanRtc.dll` and `datachannel.dll` | Adapt the active DirectPlay session and transport messages over WebRTC inside the game process. The online room accepts one guest even if the LAN menu shows a larger limit. |

The module lives in `System/MultiplayerSupport` with its network libraries under `WebRTC`. It ships no replacement game executable or system DirectPlay DLL. The game still needs the Windows component.

## Messages {#messages}

| Format | Meaning |
| --- | --- |
| `ZNR1` | A 72-byte reliable notice advertises a session, admits a player or reports a departure. The session GUID links the two games. |
| `ZRC1` | A 24-byte header carries the format tag, sender, recipient, flags, payload length and sequence. The original message follows, including its origin and channel. |
| `control` | Guaranteed messages travel in order. |
| `updates` | Ordinary updates travel without ordering or retransmission. Round-trip probes use this channel. |

The host has player ID `1` and the guest `0x20001`. The adapter constructs DirectPlay system notifications locally and wakes the game's receive thread. Losing the host ends the match. There is no host migration.

## Arena and menus {#arena}

A multiplayer scene has [scene type](../resources/SCN/SCN_Dataset.md#scene-type) `2`. The [trigger table](../resources/SCN/SCN_Trigger.md#trigger-type) identifies the player start (`2`), observer position (`51`), healing pool (`52`) and mana pool (`53`). Scene and trigger types are separate fields.

The server browser (`MPB003T.BMP`) and lobby (`MPB000T.BMP`) use 2048 × 1536 renders of the original Farydome world `md_0001.bsp`. Only the scenery and panel borders are baked into the images. The game draws the text, controls and ready indicators.
