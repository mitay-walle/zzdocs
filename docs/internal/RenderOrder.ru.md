# Порядок отрисовки {#renderorder}

## 3D {#3d}

По умолчанию: Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |

| Состояние рендера | Описание | TexAddress | Fog | ZFunc | ZTest | ZWrite | ZBias | SrcBlend | DestBlend | АльфаРеф? | VertexAlpha
|:------------:|:------------|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 67 | Статический фон | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
|    | Динамический фон |
| 56 | World  | Wrap | True | LessEqual | True | True | 0 | One | Zero | 0.082352944 | True |
| 44 | Footprints | Wrap | True | LessEqual | True | False | 1 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
| 63 | Актерские роли | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
| 58 | Стандартная модель FOModel | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
| 59 | FOModel Additive 3 | Wrap | False | LessEqual | True | True | 0 | SrcAlpha | One | 0.082352944 | True |
|    | Порядок действия 0 |
| 64 | Model | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0 | True |
| 58 | Стандартная модель 2 | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
| 59 | FOModel Additive 2 | Wrap | False | LessEqual | True | True | 0 | SrcAlpha | One | 0.082352944 | True |
| 61 | FOModel EnvMap | Wrap | True | LessEqual | True | False | 1 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
|    | Порядок действия 1 |
| 68 | Модели DynModels Not4 | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0 | True |
| 69 | DynModels | Wrap | True | LessEqual | True | True | 0 | One | Zero | 0.082352944 | True |
| 58 | Стандартная модель FOModel 3 | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
| 60 | FOModel Аддитивный 1 | Wrap | False | LessEqual | True | False | 0 | SrcAlpha | One | 0.082352944 | True |
| 65 | Порядок действия 2 | WrapNoPersp | True | LessEqual | True | False | 0 | SrcAlpha | InvSrcAlpha | 0 | True |
|    | StdEffect |
| 66 | Система Waypoint Debug | Wrap | True | LessEqual | True | True | 0 | SrcAlpha | InvSrcAlpha | 0.082352944 | True |
|    | Коллайдер Debug Actor |
|    | Коллайдер FOModel |
|    | Отладочные триггеры |
|    | Тревога Waypoint триггер |
|    | Эффекты звука от отладки 3D |
| Mod | Эффекты DebugIcon |
|     | DebugIcon Soundeffects 3D-версия |
|     | Триггеры DebugIcon |
|     | Источники света DebugIcon |
|     | DebugIcon FOModel |
|     | Эффекты DebugText |
|     | Модели DebugText |
|     | DebugText FOModels |
|     | DynModels DebugText |
|     | Отладка локальных триггерных точек |
|     | Сплин отладчика |
