# TNTRun: Classic Reborn

**Created by Felipe Rosales Espinoza.**


A modern Bedrock remake inspired by JellyBrick/TNTRUN (2016). The original archive contained an old PocketMine/MCPE arena in an obsolete world format, so this project recreates its multi-floor arena and core gameplay for current Bedrock.

## Install
1. Open `TNTRun-Classic-Reborn.mcaddon` with Minecraft Bedrock.
2. Create a new world (or use a test world).
3. Enable the imported behavior pack and resource pack.
4. Enable cheats and the Script API/Beta APIs if your version requests them.
5. Enter the world and wait for the arena to build around 0,0.

## Play
- Players stand inside the arena and run `/scriptevent tntrun:start`.
- At least two players are required.
- Sand disappears under players as they move. Falling below the arena eliminates a player.
- The last remaining player wins.
- Run `/scriptevent tntrun:reset` between rounds.
- Run `/scriptevent tntrun:help` for the command list.

## Credits
The modern Bedrock revival and this repository are created and maintained by **Felipe Rosales Espinoza**. The project is inspired by the original 2016 PocketMine/MCPE TNTRUN project by **JellyBrick**: https://github.com/JellyBrick/TNTRUN

## Notes
This is a standalone recreation, not a direct conversion of the 2016 PocketMine plugin. The old map layout is preserved as a compact four-floor arena concept, while the round logic is implemented with the modern Bedrock Script API.
