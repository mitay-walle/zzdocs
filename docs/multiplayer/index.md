# Play by code {#play-by-code}

Two players can duel over the internet from **Multiplayer** in ZanZarah. One hosts the match and sends a private code to the other. No separate launcher, account with the room service, VPN or ReShade is required.

## Before you play {#setup}

Both players need the Windows Steam edition (build `743506`) and a [save](../resources/DAT.md) with a fairy team.

1. Press **Win + R** and run `optionalfeatures`.
2. Expand **Legacy Components**.
3. Check **DirectPlay** and confirm with **OK**. Restart if Windows asks.
4. Install [Modding Foundation](https://www.nexusmods.com/zanzarahthehiddenportal/mods/6) 1.8.113 or later in Vortex.
5. Install the same version of [Multiplayer Support](https://www.nexusmods.com/zanzarahthehiddenportal/mods/17) on both PCs. This guide covers 0.5.0.
6. Enable both mods in Vortex.
7. Click **Deploy Mods**.
8. Start ZanZarah and open **Multiplayer**.

The two online actions appear alongside the original LAN controls.

[![Multiplayer browser with Host online and Join by code](../assets/multiplayer-menu.png){ loading=lazy }](../assets/multiplayer-menu.png)

## Host a duel {#host}

1. Click **Host online** (**F6**).
2. Copy the ten-character invitation with **Copy** or **Ctrl+C**.
3. Send it privately to your opponent.
4. Click the game's **Create** button.
5. Choose your save.

You can also copy the code while waiting in the lobby. The invitation lasts about five minutes. **Del** cancels the room action in the server browser.

## Join a duel {#join}

1. In **Multiplayer**, press **Ctrl+V** or open **Join by code** (**F7**) and enter the code manually.
2. Check the ten characters. Pasting accepts lowercase Latin letters, spaces and hyphens.
3. Press **Enter** or click **Join** to contact the host.
4. Select the host's row once it appears.
5. Click **Join** under the server list to enter the game.
6. Choose your save.

The first **Join** connects the two games. The second opens the original session. If no row appears, [check the connection](connection.md#room-errors).

## Start the fight {#ready}

Both players click the check mark at the bottom right of the lobby to signal readiness.

[![The two players in the original lobby and the Ready check mark](../assets/multiplayer-lobby.png){ loading=lazy }](../assets/multiplayer-lobby.png)

Hold **Tab** during the fight to [check latency](connection.md#indicator). The [direct connection](protocol.md#handshake) exposes network addresses to the other player and the signaling service. Only share an invitation with someone you trust.
