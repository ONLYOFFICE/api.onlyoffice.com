# SelectionInfo

所选内容的描述，所有类型均包含 "sheet"："cell" - address、value；"range" | "columns" | "rows" | "sheet" - address、activeCell，对于单个区域还包含 cols、rows、values（最多 3 列 4 行）；"cellText" - address、text；"drawing" - drawings；"drawingText" - drawing、text。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| activeCell | string | 活动单元格的地址。 |
| address | string | A1 样式，多个区域之间用逗号分隔，例如 "A1:B2,D4"、"D:E"、"3:4"。 |
| cols | number | 区域中的列数。 |
| drawing | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md) | 包含该文本的绘图对象。 |
| drawings | [SelectionDrawingInfo](../Enumeration/SelectionDrawingInfo.md)[] | 所选的绘图对象。 |
| editor | [editorType](../Enumeration/editorType.md) | 编辑器类型。 |
| rows | number | 区域中的行数。 |
| sheet | string | 工作表名称。 |
| text | string | 所选的文本。仅放置光标时为空。 |
| type | string | 所选内容的类型。 |
| value | string | 单元格显示的值。 |
| values | string[][] | 显示的值，按行排列。 |

## 示例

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
