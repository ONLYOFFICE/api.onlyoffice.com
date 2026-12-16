# Table

遍历进入表格时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Table(table);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| table | 必需 | [ApiTable](../../ApiTable/ApiTable.md) |  | 表格。 |

## 返回值

boolean

## 示例

使用文档访问者报告文档中每个表格的行数。

```javascript editor-docx
// The Table hook receives each table, and returning true skips its rows, cells and text.

// Add two tables and write the row count of each table into a new paragraph.

const doc = Api.GetDocument();
const small = Api.CreateTable(2, 2);
small.SetStyle(doc.GetStyle("Bordered"));
doc.Push(small);
const large = Api.CreateTable(4, 3);
large.SetStyle(doc.GetStyle("Bordered"));
doc.Push(large);

const rows = [];
const visitor = doc.GetDocumentVisitor();
visitor.Table = function (table) {
	rows.push(table.GetRowsCount());
	return true;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Rows per table: " + rows.join(", "));
doc.Push(result);
```
