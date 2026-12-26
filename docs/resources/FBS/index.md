# FBS database {#basic-information}
[IDs for new records and edits to other mods](../../modding/records.md#identity).

## Contents {#the-content}

| File | Data |
|---|---|
| fb0x00   | The index file |
| [[fb0x01]] | Fairies |
| [[fb0x02]] | Strings |
| [[fb0x03]] | Spells  |
| [[fb0x04]] | Items   |
| [[fb0x05]] | NPCs    |
| [[fb0x06]] | Dialog lines |

## Data format

`_fb0x00.fbs` lists column names. Other files contain rows, including [scripts](../../internal/Scripts.md). Each row has a UID even though the index omits it. Column indices can be wrong. Use the field order within each table.

| Structure | Fields in order |
|---|---|
| Index | Column count (`uint`), `Column[]` |
| <span id="column">Column</span> | Type (`uint`, constant across columns, purpose unclear), name (`zstring`) |
| Data file | Row count (`uint`), `Row[]` |
| <span id="row">Row</span> | UID (`uint`), populated column count (`uint`), `ColumnData[]` |
| <span id="columndata">ColumnData</span> | Type code (`enum`), column index (`uint`), value |
| <span id="uuid">UUID</span> | Three `uint` fields in order. The first is unused, followed by UID and type |
| <span id="buffer">Buffer</span> | Size (`uint`), byte array |

### Value types {#data-type-enum}

`uint` and `enum` each occupy 4 bytes.

| Code | Type | Value |
|---|---|---|
| 0 | String | `zstring` |
| 1 | Uint | `uint` |
| 3 | UUID | 12 bytes |
| 4 | Byte | 1 byte |
| 5 | Buffer | Size and data |
