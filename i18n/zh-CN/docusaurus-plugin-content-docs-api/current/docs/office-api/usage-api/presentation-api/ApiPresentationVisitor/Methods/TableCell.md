# TableCell

遍历进入表格单元格时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.TableCell(cell, start, end);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| cell | 必需 | [ApiTableCell](../../ApiTableCell/ApiTableCell.md) |  | 表格单元格。 |
| start | 可选 | number |  | 按选区遍历部分选中的单元格时，为单元格内容中第一个选中元素（段落、表格、块级内容控件）的索引；遍历整个单元格时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的单元格时，为单元格内容中最后一个选中元素的索引（包含该元素）；遍历整个单元格时为 undefined。 |

## 返回值

boolean

## 示例

使用演示文稿访问者为演示文稿中包含指定单词的表格单元格添加底纹。

```javascript editor-pptx
// The TableCell hook receives each table cell before its content is visited.

// Fill a table with task states and shade the cells with the "Done" text.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const table = Api.CreateTable(2, 2);
table.SetPosition(608400, 1267200);
slide.AddObject(table);
table.GetCell(0, 0).GetContent().GetElement(0).AddText("Design");
table.GetCell(0, 1).GetContent().GetElement(0).AddText("Done");
table.GetCell(1, 0).GetContent().GetElement(0).AddText("Testing");
table.GetCell(1, 1).GetContent().GetElement(0).AddText("In progress");

const visitor = presentation.GetVisitor();
visitor.TableCell = function (cell) {
	if (cell.GetContent().GetElement(0).GetText().indexOf("Done") !== -1)
		cell.SetShd(Api.CreateShd("clear", Api.Color("#E2EFDA")));
	return true;
};
visitor.Traverse();
```
