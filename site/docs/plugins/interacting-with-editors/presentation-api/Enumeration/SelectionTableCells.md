# SelectionTableCells

The selected table cells in the selection description. A merged cell counts as all the rows and columns it spans.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| col | number | The number of the first selected table column, starting from 1. |
| cols | number | The number of the selected table columns. |
| row | number | The number of the first selected table row, starting from 1. |
| rows | number | The number of the selected table rows. |

## Example

```javascript
let selectionTableCells = {
    "row": 2,
    "col": 1,
    "rows": 2,
    "cols": 2
}
```
