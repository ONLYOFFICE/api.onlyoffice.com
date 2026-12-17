# SelectionInfo

Selection description, all types have "slide": "none" - nothing is selected on the slide; "drawing" - drawings; "drawingText" - drawing, text; "tableCells" - drawing, text, cells; "slides" - slides; "notesText" | "outlineText" - text. Views other than the normal and outline ones give "none" without "slide".

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| cells | [SelectionTableCells](../Enumeration/SelectionTableCells.md) | The selected table cells. |
| drawing | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md) | The drawing with the text. |
| drawings | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md)[] | The selected drawings. |
| editor | [editorType](../Enumeration/editorType.md) | The editor type. |
| slide | number | The current slide number, starting from 1. |
| slides | number[] | The numbers of the slides selected in the slide list, starting from 1. |
| text | string | The selected text. Empty when only the cursor is placed. |
| type | string | The selection type. |

## Example

```javascript
let selectionInfo = {
    "editor": "slide",
    "type": "tableCells",
    "slide": 2,
    "drawing": {
        "type": "table",
        "id": "1_725",
        "name": "Table 5",
        "cols": 3,
        "rows": 4
    },
    "text": "North\t10\r\nSouth\t8",
    "cells": {
        "row": 2,
        "col": 1,
        "rows": 2,
        "cols": 2
    }
}
```
