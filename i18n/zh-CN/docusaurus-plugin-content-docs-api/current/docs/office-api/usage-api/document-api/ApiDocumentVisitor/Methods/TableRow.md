# TableRow

遍历进入表格行时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.TableRow(row);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| row | 必需 | [ApiTableRow](../../ApiTableRow/ApiTableRow.md) |  | 表格行。 |

## 返回值

boolean

## 示例

使用文档访问者为文档中每个表格的行编号。

```javascript editor-docx
// The TableRow hook is called for each row before its cells are visited.

// Add a table and write the row number into the first cell of each row.

const doc = Api.GetDocument();
const table = Api.CreateTable(3, 2);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);

const visitor = doc.GetDocumentVisitor();
visitor.TableRow = function (row) {
	row.GetCell(0).GetContent().GetElement(0).AddText("Row " + (row.GetIndex() + 1));
	return true;
};
visitor.Traverse();
```
