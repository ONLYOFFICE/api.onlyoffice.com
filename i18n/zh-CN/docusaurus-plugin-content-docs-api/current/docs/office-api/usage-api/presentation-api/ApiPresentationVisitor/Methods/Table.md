# Table

遍历进入表格时调用的钩子函数。它在同一表格的 Drawing 钩子函数之后调用。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Table(table);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| table | 必需 | [ApiTable](../../ApiTable/ApiTable.md) |  | 表格。 |

## 返回值

boolean

## 示例

使用演示文稿访问者报告演示文稿中每个表格的大小。

```javascript editor-pptx
// The Table hook is called right after the Drawing hook for the same table, and returning true skips the table rows.

// Add two tables to a slide and write the number of rows and columns of each table into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const small = Api.CreateTable(2, 2);
small.SetPosition(608400, 1267200);
slide.AddObject(small);
const large = Api.CreateTable(3, 4);
large.SetPosition(608400 + 160 * 36000, 1267200);
slide.AddObject(large);

const sizes = [];
const visitor = presentation.GetVisitor();
visitor.Table = function (table) {
	sizes.push(table.GetRowsCount() + "x" + table.GetRow(0).GetCellsCount());
	return true;
};
visitor.Traverse();

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Table sizes (rows x columns): " + sizes.join(", "));
slide.AddObject(result);
```
