# Scenes (SCN) {#basic-information}

SCN files describe objects and gameplay rules in exploration areas and duel arenas. [BSP](../BSP.md) and [DFF](../DFF.md) files supply geometry.

## General format

Each section occurs at most once. A `zstring` holds its name in brackets. The contents determine the section size. Empty `Scenefile` and `EOS` sections mark the beginning and end. Arrays usually start with an unsigned 32-bit count.

## Sections

|             Link             |      Name(s)      | Description |
|:----------------------------:|:-----------------:|-------------|
| [ [x] ](../../internal/ZZVersion.md) | Version           | information about build version, date/time, author, release country...|
| [Misc](SCN_Misc.md)            | Misc              | World paths, ambient light, initial camera, fog and clipping |
| [WaypointSystem](SCN_WaypointSystem.md)  | WaypointSystem    | __mostly unknown__ information about the waypoints |
| [Dataset](SCN_Dataset.md)         | Dataset           | various gameplay information like scene id or name |
| -/-                          | SceneOrigin       | A vector to the middle of the world |
| [Backdrop](SCN_Backdrop.md)        | Backdrop          | A specifier about the background of the scene |
| [Light](SCN_Light.md)           | Lights            | A collection of light information |
| [FOModel](SCN_FOModel.md) | FOModels <br/> FOModels_v2 <br/> FOModels_v3 <br/> FOModels_v4 | A collection of optional models |
| [Model](SCN_Model.md) | Models <br/> Models_v2 <br/> Models_v3 <br/> Models_v4 | A collection of important models |
| [DynamicModel](SCN_DynamicModel.md)    | DynamicModels     | A collection of apparence-changing models |
| [Trigger](SCN_Trigger.md)         | Triggers          | A collection of triggers |
| [Sample](SCN_Sample.md) | Samples <br/> 2DSamples_v2 | A collection of 2D samples |
| [3DSample](SCN_3DSample.md)        | 3DSamples_v2      | A collection of 3D samples |
| [Effect](SCN_Effect.md) | Effects <br/> Effects_v2 | A collection of effects |
| [VertexModifier](SCN_VertexModifier.md)  | VertexModifiers   | __mostly unknown__ collection of vertex modifiers |
| [TextureProperty](SCN_TextureProperty.md) | TextureProperties | Footsteps applicable to certain textures |
| [Behavior](SCN_Behavior.md)        | Behaviors         | collection of Behaviors tied to models |
| [Scene](SCN_Scene.md)           | Scene             | __completly unknown__ collection about scene items |
| -/-                          | SoundProvider     | An unused specifier (32bit uint) about some kind of sound settings |
| [AmbientSound](SCN_AmbientSound.md)    | AmbientSound      | A specifier about the ambient sounds |
| [Music](SCN_Music.md)           | Music             | A specifier about the music |
