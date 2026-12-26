# Животные {#animals}

Пикси обрабатываются отдельно. Поведение остальных животных обычно задают три компонента.

- `AnimalBase` хранит ссылку для `AnimalManager`.
- `AnimalController` управляет моделью, анимацией и положением.
- `AnimalBaseAI` задаёт поведение, обычно через [WaypointAI](Animals.md#waypointai).

Каждому животному соответствует хотя бы один [файл описания](../resources/AED.md). За пределами дистанции активации игра перестаёт обновлять животное. Дополнительные параметры, включая скорость, задаёт [триггер](Triggers.md#animal).

|               Ссылка        | Тип |       Файл актера      |     Имя    |    Расстояние активации   |
|:-------------------------:|:----:|:---------------------:|-------------|-------------------------:|
| [Описание](#butterfly)       |   0  | a000sa00<br/>a001sa00 | Butterfly   |                      120 |
| [Описание](#dragonfly)       |   1  | a002sa01              | Dragonfly   |                      200 |
| [Описание](#bird)            |   2  | a003sa02<br/>a005sa04 | Brown bird<br/>White? bird |       400 |
|                           |   3  |                       | __Неиспользованный тип__ |                      |
| [Описание](#frog)            |   4  | a004sa03              | Frog        |                      300 |
| [Описание](#bluebird)        |   5  | a005sa04              | Blue bird   |                     5000 |
| [Описание](#firefly)         |   6  |    -/-                | Firefly     |                      700 |
| [Описание](#bug)             |   7  | a006sa05<br/>a007sa06 | Red bug<br/>green bug |            120 |
| [Описание](#collectionfairy) |   8  |    -/-                | Collection fairy |                 700 |
| [Описание](#rabbit)          |   9  | a008sa07              | Rabbit      |                      300 |
| [Описание](#chicken)         |  10  | a020sa20<br/>a021sa20 | Brown chicken<br/>White chicken |  500 |
| [Описание](#black-pixie)     |  11  | u010s10m              | "Black pixie" |                    300 |

## Butterfly {#butterfly}

Бабочка с одинаковой вероятностью выбирает одну из двух моделей. Скорость равна `ii2 * 0.001`. Она движется по восьмёрке, обычно без проверки столкновений. Условие `randomFloat() <= 0.0` делает одно направление вращения крайне редким.

### ButterflyAI {#butterflyai}
Обновление в псевдокоде

```C
degreeDelta = timeDelta * 40
newDegrees = lastDegrees + degreeDelta
lastDegrees = newDegrees
if (newDegrees > 360) {
    degreeDelta -= (360 - degreeDelta)
    rotateDir *= -1
    lastDegrees = 0
}
rotateY(degreeDelta * rotateDir)
moveForward(speed * timeDelta)
```

## Dragonfly {#dragonfly}
Стрекоза использует [WaypointAI](#waypointai), летит со скоростью 5, останавливается максимум на 4 секунды и не убегает от игрока.

## Bird {#bird}
Уже один триггер создаёт в сцене четыре места для птиц. Новые триггеры не увеличивают это число. Две модели равновероятны, скорость равна 4.

### BirdAI в функции обновления {#birdai-implemented-directly-in-their-update-function-not-as-ai-class}

В каждом кадре свободное место с вероятностью 60 % занимает птица. Её появление описывает следующий код.

```C
setLocationToTrigger()
v1 = Vector(
    triggerDir.X * -1,
    0,
    triggerDir.Y * -1)
move( normalize(v1) * 10 )

pitchSpeed = ii3 * 0.001
distanceLeft = (randomFloat()+0.5) * 50
```

После появления птицы выполняется следующий код.

```C
moveDistance = speed * timeDelta; // remember: speed is fixed at 4
newDistanceLeft = distanceLeft - moveDistance
if (newDistanceLeft > 0) {
    triggerDir.y += timeDelta * pitchSpeed
    setDirection(triggerDir)
    move( triggerDir * moveDistance )
}
else
    markAsSpawnable();
```

## Frog {#frog}

Лягушка использует одну модель и [WaypointAI](#waypointai). Скорость равна 5, пауза длится до 5 секунд. От игрока лягушка не убегает.

## BlueBird {#bluebird}

Синяя птица использует одну модель и [собственный алгоритм](#bluebirdai). Центр окружности смещён от триггера вдоль его направления на `ii2 * 0.01`. Скорость равна `ii3 * 0.001`.

### BlueBirdAI {#bluebirdai}

```
moveSin = sin(timeDelta * speed)
moveCos = sin(timeDelta * speed)
deltaPos = pos - center
newPos = center + Vector(
    moveCos * deltaPos.X - moveSin * deltaPos.Z,
    pos.Y,
    moveSin * deltaPos.X + moveCos * deltaPos.Z)

setDirection( normalize( newPos - pos) )
setPosition( newPos )
```

## Firefly {#firefly}

Вместо модели светлячок использует эффект 4018 и движется по [WaypointAI](#waypointai). При появлении выбираются скорость `randomFloat() * 3.0`, длительность паузы `randomFloat()` и высота от 0 до `maxBounce = ii2 * 0.5`.

Дополнительная логика обновления

```
curBounce += timeDelta * 1000
if (curBounce > maxBounce) {
    curBounce = 0;
    maxBounce = randomFloat() * 600 + 400; // yes this overwrites the parameter ii2
}
moveUp( sin( curBounce * 2 * PI / maxBounce ) * 0.02)
```

## Bug {#bug}

Жук с равной вероятностью выбирает одну из двух моделей. Движется по [WaypointAI](#waypointai) со скоростью 0,2 и не убегает от игрока.

## CollectionFairy {#collectionfairy}

Фею из резерва нельзя разместить в файле сцены напрямую. Игра создаёт её в Лондоне по [триггерам CollectionWizform](../resources/SCN/SCN_Trigger.md#trigger-type) и составу резерва. При появлении определяются вид, модель и частота колебаний `randomFloat() * 40 + 60`. Движением управляет [CollectionFairyAI](#collectionfairyai).

### CollectionFairyAI {#collectionfairyai}

```
posOffset = Vector(
    0.1 * cos(allTime * 0.0033333),
    0.02 * cos(allTime / bounceFreq),
    0.1 * sin(allTime * 0.0033333))
dirToPlayer = normalize( playerPos - triggerPos )

setPosition( triggerPos - dirToPlayer + posOffset );
lookAt(playerPos)
```

## Rabbit {#rabbit}

Кролик использует одну модель и [WaypointAI](#waypointai). Скорость равна 2,1. Кролик останавливается максимум на 5 секунд и не убегает от игрока.

## Chicken {#chicken}

Параметр `ii2` выбирает одну из двух моделей курицы. Среди животных с [WaypointAI](#waypointai) только куры убегают от игрока. Скорость равна 2,1, пауза длится до 6 секунд. Начальная точка выбирается случайно среди точек для животных в радиусе 500.

## Черный пикси {#black-pixie}

«Чёрный пикси» является условным именем. Внутреннее название неизвестно.
Используется одна модель и [WaypointAI](#waypointai). Скорость равна 2,1, пауза длится до 5 секунд.

## WaypointAI {#waypointai}

Большинство животных использует этот алгоритм движения по путевым точкам. Особенности зависят от вида.

> TODO
