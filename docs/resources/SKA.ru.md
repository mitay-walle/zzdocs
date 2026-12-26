# SKA {#ska}
SKA Файлы используются для описания анимации актеров.Несмотря на формат данных, разрабатываемый Criterion Software for Renderware, файл не наследует [RWBS](./RWBS/index.md) format.

## Формат данных {#data-format}

| Размер | Тип | Описание |
|------|------|-------------|
|  4b  | uint | Количество кадров
|  4b  | uint | _flags_ __unused__
|  4b  |float | _duration_
|      |KeyFrame[]| рамки

### KeyFrame {#keyframe}

| Размер | Тип | Описание |
|------|------|-------------|
| 16b  |Quaternion|Вращение костей
| 12b  |Vector|Положение костей
|  4b  |float | _time_
|  4b  | uint | Смещение данных родительских кадров
