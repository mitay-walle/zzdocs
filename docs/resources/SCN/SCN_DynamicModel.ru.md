# DynamicModels {#dynamicmodels}

Модели, внешний вид которых может меняться со временем. Механизм изменения изучен частично.

### Формат {#format}

Содержание раздела содержит структурный массив.

| Размер | Тип  | Описание |
|------|-------|-------------|
|  4B  | uint  | Индекс |
|  4B  | uint  | __unknown__ целое число |
|  4B  | uint  | __unknown__ целое число |
| 12B  | Vec3f | position |
| 12B  | Vec3f | вектор движения |
|  4B  | float | __unknown__ плавающий параметр |
|  4B  | float | __unknown__ плавающий параметр |
| 12B  | Vec3f | __unknown__ какой-то вектор |
|  4B  | uint  | __unknown__ целое число |
|  4B  | uint  | __unknown__ целое число |
|      |DynModelData[3]| __unknown__ изменение параметров см. [DynModelData](#dynmodeldata)) |

### DynModelData {#dynmodeldata}

| Размер | Тип  | Описание |
|------|-------|-------------|
|  4B  | float | __unknown__ какой-то плавающий параметр |
|  4B  | float | __unknown__ какой-то плавающий параметр |
|  4B  | float | __unknown__ какой-то плавающий параметр |
|  4B  | float | __unknown__ какой-то плавающий параметр |
|  4B  | float | __unknown__ какой-то плавающий параметр |
|  4B  | float | __unknown__ какой-то плавающий параметр |
|  4B  | float | __unknown__ какой-то плавающий параметр |
|  1B  | uint  | __unknown__ целое число |
|  4B  | uint  | __unknown__ какой-то цвет |
|  4B  | uint  | __unknown__ некоторый целочисленный параметр |
|      |zstring| имя файла модели |
|      |zstring| имя файла texture |
