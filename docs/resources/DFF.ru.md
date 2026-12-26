# DFF {#dff}

DFF хранит геометрию и материалы модели. У персонажей также описывает скелет и привязку вершин к костям.

## Формат данных {#data-format}

Секции [RWBS](./RWBS/index.md) образуют дерево.

## Общая структура {#common-structure}

* 1 [Clump](./RWBS/RWClump.md)
    * 1 [FrameList](./RWBS/RWFrameList.md)
        * 1 н [Extension](./RWBS/RWExtension.md)
            * 0-1 [AnimationPLG](./RWBS/RWAnimationPLG.md)
    * 1 [GeometryList](./RWBS/RWGeometryList.md)
        * 1 [Geometry](./RWBS/RWGeometry.md)
            * 1 [MaterialList](./RWBS/RWMaterialList.md)
                * 1 н [Material](./RWBS/RWMaterial.md)
                    * 1 [Texture](./RWBS/RWTexture.md)
            * 1 [Extension](./RWBS/RWExtension.md)
                * 1 [BinMeshPLG](./RWBS/RWBinMeshPLG.md)
                * 1 [MorphPLG](./RWBS/RWMorphPLG.md)
    * 1 [Atomic](./RWBS/RWAtomic.md)
        * 1 [Extension](./RWBS/RWExtension.md)
            * 1 [SkinPLG](./RWBS/RWSkinPLG.md)
    * 1 [Extension](./RWBS/RWExtension.md)
        * 1 [AnimationPLG](./RWBS/RWAnimationPLG.md)
