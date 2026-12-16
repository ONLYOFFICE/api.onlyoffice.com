# Traverse

遍历创建访问者时所基于的文档内容，并为每个节点调用已指定的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Traverse(isSelection);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| isSelection | 可选 | boolean | false | 仅遍历内容的选中部分，而不是全部内容。 |

## 返回值

boolean

## 示例

使用文档访问者遍历文档并统计其中的段落、表格和字符数量。

```javascript editor-docx
// The visitor calls the assigned hooks for every paragraph, table and piece of text, including the content of table cells.

// Add a paragraph and a table, count what the visitor finds and write the result into a new paragraph.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
paragraph.AddText("This is a sample text.");
const table = Api.CreateTable(2, 2);
table.GetCell(0, 0).GetContent().GetElement(0).AddText("Cell 1");
table.GetCell(1, 1).GetContent().GetElement(0).AddText("Cell 4");
doc.Push(table);

let paragraphs = 0;
let tables = 0;
let characters = 0;
const visitor = doc.GetDocumentVisitor();
visitor.Paragraph = function (paragraph) {
	paragraphs += 1;
	return false;
};
visitor.Table = function (table) {
	tables += 1;
	return false;
};
visitor.Text = function (text) {
	characters += text.length;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Paragraphs: " + paragraphs + ", tables: " + tables + ", characters: " + characters);
doc.Push(result);
```
