# GetConditionalTableStyle

返回一组格式属性，这些属性将有条件地应用于表格中符合 sType 参数指定要求的部分。

## 语法

```javascript
expression.GetConditionalTableStyle(sType);
```

`expression` - 表示 [ApiStyle](../ApiStyle.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| sType | 可选 | [TableStyleOverrideType](../../Enumeration/TableStyleOverrideType.md) | "wholeTable" | 必须应用格式属性的表格部分。 |

## 返回值

[ApiTableStylePr](../../ApiTableStylePr/ApiTableStylePr.md)

## 示例

获取演示文稿表格样式的条件格式部分。

```javascript editor-pptx
// The returned part keeps the table properties applied to the matching region of a table.

// Set orange borders for the wholeTable part and display the part type in the first cell.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
const table = Api.CreateTable(3, 3);
const style = presentation.GetStyle("Medium Style 2 - Accent 1");
table.SetStyle(style);
const wholeTable = style.GetConditionalTableStyle("wholeTable");
const tablePr = wholeTable.GetTablePr();
tablePr.SetTableBorderAll("single", 1, Api.CreateSolidFill(Api.RGB(255, 111, 61)));
wholeTable.SetTablePr(tablePr);
const paragraph = Api.CreateParagraph();
paragraph.AddText("Conditional style part: " + wholeTable.GetType());
table.GetCell(0, 0).GetContent().Push(paragraph);
slide.RemoveAllObjects();
slide.AddObject(table);
```
