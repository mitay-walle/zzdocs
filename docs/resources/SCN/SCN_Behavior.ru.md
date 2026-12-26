# Behaviors {#behaviors}

Правила обработки моделей. Игра группирует родственные типы поведения по общей функции, затем выбирает конкретный вариант.

## Формат {#format}

| Размер | Тип  | Описание |
|------|-------|-------------|
|  4B  | enum  | [Тип поведения](#behaviortype) |
|  4B  | uint  | idx это поведение должно быть связано с |

### BehaviorType {#behaviortype}

Игра группирует определенные типы поведения в одну основную функциональность, а затем делится соответственно.

| Значение |        Имя       | Описание |
|:-----:|-------------------|-------------|
|  800  | Cloud             | unused |
|  900  | SmpleDoorLeft     | |
|  901  | SimpleDoorRight   | |
|  902  | MetalDoorLeft     | unused |
|  903  | CityDoorDown      | unused |
|  904  | CityDoorUp        | |
|  910  | DoorGold          | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  911  | DoorSilver        | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  912  | DoorCopper        | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  913  | DoorBronze        | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  914  | DoorIron          | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  915  | DoorPlating       | unused |
|  916  | DoorGlass         | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  917  | DoorWithLock      | unused |
|  918  | CityDoorLock      | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  919  | LockedMetalDoor   | |
|  920  | LockedWoodenDoor  | unused |
|  921  | DoorRed           | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  922  | DoorYellow        | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
|  923  | DoorBlue          | [Смотрите подробности](../../internal/Behaviors.md#locked-doors) |
| 1000  | Collectable       | [Смотрите подробности](../../internal/Behaviors.md#collectable) |
| 1001  | Collectable_EFF0  | |
| 1002  | Collectable_EFF1  | unused |
| 1010  | *GenCollectable*    | генерируется только во время выполнения, а не оригинальное имя; |
| 1011  | *GenCollectable_EFF0* | генерируется только во время выполнения (используется для монет / кристаллов), а не оригинальное название; |
| 1012  | *GenCollectable_EFF1* | генерируется только во время выполнения (вероятно, не используется), а не оригинальное имя; |
| 1100  | Lock              | |
| 1500  | BlockerStone      | |
| 1501  | BlockerPlant      | unused |
| 1502  | MagicBridgeStatic | |
| 1503  | IronGate          | unused |
| 1504  | MagicBridge0      | |
| 1505  | MagicBridge1      | |
| 1506  | MagicBridge2      | |
| 2000  | LookAtPlayer      | unused |
| 2001  | Swing             | |
| 2002  | FlameAnimation    | unused |
| 2003  | SkyMovement       | |
| 2004  | River2            | |
| 2005  | River3            | |
| 2006  | River4            | unused |
| 2007  | WaterAnimation    | unused |
| 2008  | YRotate1          | |
| 2009  | YRotate2          | |
| 2010  | Bird              | unused |
| 2011  | TextureWobble     | unused |
| 2012  | SimpleCorona      | unused |
| 2013  | BirdCircle        | unused |
| 2014  | ZRotate1          | |
| 2015  | ZRotate2          | |
| 2016  | XRotate1          | |
| 2017  | XRotate2          | |
| 2018  | River5            | unused |
| 2019  | River6            | unused |
| 2020  | River7            | unused |
| 2021  | River8            | unused |
| 2100  | FlyAwayVisible    | unused |
| 2101  | FlyAwayInvisible  | unused |
| 2102  | FlyAwayStraight   | unused |
