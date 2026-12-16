# SetCellBorderTop

设置应在当前表格单元格顶部显示的边框。

## 语法

```javascript
expression.SetCellBorderTop(type, size, fill);
```

`expression` - 表示 [ApiTableCell](../ApiTableCell.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| type | 必需 | [BorderType](../../Enumeration/BorderType.md) |  | 单元格顶部边框样式。 |
| size | 必需 | [mm](../../Enumeration/mm.md) |  | 当前边框的宽度。 |
| fill | 必需 | [ApiFill](../../ApiFill/ApiFill.md) |  | 用于填充当前边框的颜色或图案。 |

## 返回值

boolean

## 示例

在演示文稿中为表格单元格顶部添加彩色边框。

```javascript editor-pptx
// Set the border type, size, and color of the top edge of a cell in a presentation.

// Create a table and apply a top border with a solid color fill in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);

const table = Api.CreateTable(2, 4);
const row = table.GetRow(0);
const cell = row.GetCell(0);
const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
cell.SetCellBorderTop("single", 2, fill);

slide.RemoveAllObjects();
slide.AddObject(table);
```
