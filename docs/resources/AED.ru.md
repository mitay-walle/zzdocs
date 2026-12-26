# AED {#aed}

Файл ActorEx Description связывает модели тела и крыльев с их анимациями.

## Формат данных {#data-format}

Первая строка `zstring` содержит `[ActorExDescriptionFile]`. Как и в [SCN](./SCN/index.md), имя каждой секции записано в квадратных скобках. Файл заканчивается пустой секцией `[EOS]`.

## Секции {#sections}

| Секция | Тип | Назначение |
|---|---|---|
| ModelFilename_Body | zstring | Модель тела [[DFF]] |
| AnimationPoolID_Body | int32 | Неиспользуемый ID набора анимаций тела |
| AnimationFilename_Body | zstring + enum | Анимация тела [[SKA]] и её [тип](#animationtype) |
| ModelFilename_Wings | zstring | Модель крыльев [[DFF]], если они есть |
| AnimationPoolID_Wings | int32 | Неиспользуемый ID набора анимаций крыльев |
| AnimationFilename_Wings | zstring + enum | Анимация крыльев [[SKA]] и её [тип](#animationtype) |
| AttachWingsToBone | int32 | ID кости тела, к которой крепятся крылья |
| HeadBoneID | int32 | ID корневой кости головы. Назначение поля неизвестно |
| EffectBoneID | int32 | ID кости для привязки эффекта |

## AnimationType {#animationtype}

| Значение |       Имя      |
|:-----:|-----------------|
|   0   | Idle0           |
|   1   | Jump            |
|   2   | Run             |
|   3   | RunForwardLeft  |
|   4   | RunForwardRight |
|   5   | Back            |
|   6   | Dance           |
|   7   | Fall            |
|   8   | Rotate          |
|   9   | Right           |
|  10   | Left            |
|  11   | Idle1           |
|  12   | Idle2           |
|  13   | Talk0           |
|  14   | Talk1           |
|  15   | Talk2           |
|  16   | Talk3           |
|  17   | Walk0           |
|  18   | Walk1           |
|  19   | Walk2           |
|  20   | SpecialIdle0    |
|  21   | SpecialIdle1    |
|  22   | SpecialIdle2    |
|  23   | FlyForward      |
|  24   | FlyBack         |
|  25   | FlyLeft         |
|  26   | FlyRight        |
|  27   | Loadup          |
|  28   | Hit             |
|  29   | Joy             |
|  30   | ThudGround      |
|  31   | UseFairyPipe    |
|  32   | UseSeaShel      |
|  33   | Smith           |
|  34   | Astonished      |
|  35   | Surprise0       |
|  36   | Surprise1       |
|  37   | Stop            |
|  38   | ThudGround2     |
|  39   | PixieFlounder   |
|  40   | JumpHigh        |
