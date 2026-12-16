# ParagraphEnd

遍历离开段落时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.ParagraphEnd(paragraph, start, end);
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

使用文档访问者的 Text 和 ParagraphEnd 钩子统计每个段落的字符数。

```javascript editor-docx
// The ParagraphEnd hook is called after all the text of a paragraph has been visited.

// Add two paragraphs, count the characters of each one and write the counts into a new paragraph.

const doc = Api.GetDocument();
doc.GetElement(0).AddText("Short line.");
const second = Api.CreateParagraph();
second.AddText("A slightly longer line of text.");
doc.Push(second);

const counts = [];
let characters = 0;
const visitor = doc.GetDocumentVisitor();
visitor.Paragraph = function () {
	characters = 0;
	return false;
};
visitor.Text = function (text) {
	characters += text.length;
};
visitor.ParagraphEnd = function () {
	counts.push(characters);
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Characters per paragraph: " + counts.join(", "));
doc.Push(result);
```
