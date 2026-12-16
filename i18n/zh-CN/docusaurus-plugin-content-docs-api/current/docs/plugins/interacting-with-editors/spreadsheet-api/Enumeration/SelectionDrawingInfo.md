# SelectionDrawingInfo

所选内容描述中的绘图对象。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| cols | number | 表格的列数。 |
| count | number | 组合中绘图对象的数量。 |
| id | string | 绘图对象的内部 ID。在 callCommand 中，Api.GetByInternalId 可根据该 ID 返回此绘图对象。 |
| name | string | 绘图对象的名称。 |
| rows | number | 表格的行数。 |
| text | string | 形状的文本（如果形状包含文本）。 |
| title | string | 图表的标题（如果图表有标题）。 |
| type | string | 绘图对象的类型："shape"、"image"、"chart"、"group"、"table"、"oleObject"、"slicer" 或 "smartArt"。 |

## 示例

```javascript
let selectionDrawingInfo = {
    "type": "chart",
    "id": "1_418",
    "name": "Chart 1",
    "title": "Revenue by month"
}
```
