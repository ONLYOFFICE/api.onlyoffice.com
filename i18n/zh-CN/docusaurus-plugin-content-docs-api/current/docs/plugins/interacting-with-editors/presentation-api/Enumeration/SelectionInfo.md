# SelectionInfo

所选内容的描述，所有类型均包含 "slide"："none" - 幻灯片上未选中任何内容；"drawing" - drawings；"drawingText" - drawing、text；"tableCells" - drawing、text、cells；"slides" - slides；"notesText" | "outlineText" - text。普通视图和大纲视图以外的视图返回不含 "slide" 的 "none"。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| cells | [SelectionTableCells](../Enumeration/SelectionTableCells.md) | 所选的表格单元格。 |
| drawing | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md) | 包含该文本的绘图对象。 |
| drawings | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md)[] | 所选的绘图对象。 |
| editor | [editorType](../Enumeration/editorType.md) | 编辑器类型。 |
| slide | number | 当前幻灯片的编号，从 1 开始。 |
| slides | number[] | 在幻灯片列表中选中的幻灯片编号，从 1 开始。 |
| text | string | 所选的文本。仅放置光标时为空。 |
| type | string | 所选内容的类型。 |

## 示例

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
