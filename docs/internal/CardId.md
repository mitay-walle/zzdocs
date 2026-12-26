# CardId

`CardId` packs the type and number of an item, spell or fairy into one value. The database row UID and the inventory instance index identify different things.

## Format

| Bits | Meaning |
|---|---|
| 0–7 | Unknown purpose. Usually `0xFF` |
| 8–15 | Type. 0 = item, 1 = spell, 2 = fairy |
| 16–31 | Number within that type |
