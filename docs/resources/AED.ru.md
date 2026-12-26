#  AED {#aed}

Описание ActorExAED) файлы в занзарах отображаются между моделью тела, дополнительной моделью крыльев и набором анимаций на часть. [Файлы сцен](./SCN/index.md).

## Формат данных {#data-format}

- Первая струна в одной AED Файл является ```[ActorExDescriptionFile]```
- После этого существует последовательность секций, все из которых начинаются с zstring, содержащей имя в квадратных скобках.
- Каждый раздел имеет свой формат данных.
- Конец файла сигнализируется заголовком раздела ```[EOS]``` которые не имеют другой информации.

## Секции {#sections}

|       SectionName       |    Dataformat    |                                      Описание                                      |
|:-----------------------:|------------------|---------------------------------------------------------------------------------------|
| ModelFilename_Body      | zstring          | The [[DFF]] Файл для тела                                                         |
| AnimationPoolID_Body    | int32            | неиспользованный ID Для анимационного бассейна                                                   |
| AnimationFilename_Body  | zstring + enum   | A [[SKA]] в бассейне анимации тела и его [AnimationType](#animationtype)          |
| ModelFilename_Wings     | zstring          | The [[DFF]] Файл для (необязательно) крыльев                                             |
| AnimationPoolID_Wings   | int32            | неиспользованный ID Для анимационного бассейна                                                   |
| AnimationFilename_Wings | zstring + enum   | A [[SKA]] в бассейне анимации крыльев и его [AnimationType](#animationtype)         |
| AttachWingsToBone       | int32            | Кость ID для крепления корневой кости крыльев к                              |
| HeadBoneID              | int32            | Корневая головная кость IDПользование еще не известно                                          |
| EffectBoneID            | int32            | Кость ID Приложить возможный эффект актера к                                      |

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
