# Paragraph

遍历进入段落时调用的钩子函数。为其指定一个函数即可处理段落。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Paragraph(paragraph, start, end);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| paragraph | 必需 | [ApiParagraph](../../ApiParagraph/ApiParagraph.md) |  | 段落。 |
| start | 可选 | number |  | 按选区遍历部分选中的段落时，为段落中第一个选中元素（文本块、超链接、内联内容控件等）的索引；遍历整个段落时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的段落时，为段落中最后一个选中元素的索引（包含该元素）；遍历整个段落时为 undefined。 |

## 返回值

boolean

## 示例

使用文档访问者将所有以“Note”开头的段落设为粗体。

```javascript editor-docx
// The Paragraph hook receives each paragraph of the document, including the paragraphs inside table cells.

// Add three paragraphs and make bold the ones whose text starts with "Note".

const doc = Api.GetDocument();
doc.GetElement(0).AddText("Note: the meeting starts at 10:00.");
const details = Api.CreateParagraph();
details.AddText("The agenda will be sent later.");
doc.Push(details);
const reminder = Api.CreateParagraph();
reminder.AddText("Note: bring the quarterly report.");
doc.Push(reminder);

const visitor = doc.GetDocumentVisitor();
visitor.Paragraph = function (paragraph) {
	if (paragraph.GetText().indexOf("Note") === 0)
		paragraph.SetBold(true);
	return true;
};
visitor.Traverse();
```
