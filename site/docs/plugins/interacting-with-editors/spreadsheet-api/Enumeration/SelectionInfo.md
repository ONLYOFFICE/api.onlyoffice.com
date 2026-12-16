# SelectionInfo

Selection description, all types have "sheet": "cell" - address, value; "range" | "columns" | "rows" | "sheet" - address, activeCell, and for a single area cols, rows, values (up to 3 columns by 4 rows); "cellText" - address, text; "drawing" - drawings; "drawingText" - drawing, text.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| activeCell | string | The active cell address. |
| address | string | A1 style, ranges separated by commas, e.g. "A1:B2,D4", "D:E", "3:4". |
| cols | number | The number of columns in the range. |
| drawing | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md) | The drawing with the text. |
| drawings | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md)[] | The selected drawings. |
| editor | [editorType](../Enumeration/editorType.md) | The editor type. |
| rows | number | The number of rows in the range. |
| sheet | string | The sheet name. |
| text | string | The selected text. Empty when only the cursor is placed. |
| type | string | The selection type. |
| value | string | The displayed cell value. |
| values | string[][] | The displayed values, row by row. |

## Example

```javascript
let selectionInfo = {
    "editor": "cell",
    "type": "range",
    "sheet": "Sheet1",
    "address": "B2:D5",
    "activeCell": "B2",
    "cols": 3,
    "rows": 4,
    "values": [
        ["Region", "Q1", "Q2"],
        ["North", "10", "12"],
        ["South", "8", "9"],
        ["West", "11", "7"]
    ]
}
```
