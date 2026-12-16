# TableRow

遍历进入表格行时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.TableRow(row);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| row | 必需 | [ApiTableRow](../../ApiTableRow/ApiTableRow.md) |  | 表格行。 |

## 返回值

boolean

## 示例

使用演示文稿访问者为演示文稿中每个表格的行编号。

```javascript editor-pptx
// The TableRow hook is called for each table row before its cells are visited.

// Add a table to a slide and write the row number into the first cell of each row.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const table = Api.CreateTable(3, 2);
table.SetPosition(608400, 1267200);
slide.AddObject(table);

const visitor = presentation.GetVisitor();
visitor.TableRow = function (row) {
	row.GetCell(0).GetContent().GetElement(0).AddText("Row " + (row.GetIndex() + 1));
	return true;
};
visitor.Traverse();
```
