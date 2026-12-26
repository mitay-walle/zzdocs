# BSP {#bsp}

BSP хранит геометрию сцены, материалы и данные столкновений.

## Формат данных {#data-format}

Секции [RWBS](./RWBS/index.md) образуют дерево.

## Типовая структура RWBS {#common-rwbs-structure}

* 1 [World](./RWBS/RWWorld.md)
    * 1 [MaterialList](./RWBS/RWMaterialList.md)
        * 1-Н [Material](./RWBS/RWMaterial.md)
            * 1 [Texture](./RWBS/RWTexture.md)
    * 1 [PlaneSection](./RWBS/RWPlaneSection.md) __or__ [AtomicSection](./RWBS/RWAtomicSection.md)
        * 2 [PlaneSection](./RWBS/RWPlaneSection.md) __or__ [AtomicSection](./RWBS/RWAtomicSection.md)
        * _for_ [AtomicSection](./RWBS/RWAtomicSection.md)
            * 1 [Extension](./RWBS/RWExtension.md)
                * 1 [BinMeshPLG](./RWBS/RWBinMeshPLG.md)
                * 1 [CollisionPLG](./RWBS/RWCollisionPLG.md)
