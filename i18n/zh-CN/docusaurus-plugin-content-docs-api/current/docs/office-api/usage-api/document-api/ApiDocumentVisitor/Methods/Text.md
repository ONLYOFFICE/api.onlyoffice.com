# Text

以文本块的文本调用的钩子函数。相互连续的字母、空格、制表符（"\t"）和换行符（"\n"）作为一个字符串传入；文本块中的任何其他元素都会将文本拆分为多次调用。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Text(text);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| text | 必需 | string |  | 文本。 |

## 返回值

boolean

## 示例

使用文档访问者统计文档的单词数。

```javascript editor-docx
// The Text hook receives the text of runs in pieces, so the pieces are joined before counting.

// Add two paragraphs, count their words and write the result into a new paragraph.

const doc = Api.GetDocument();
doc.GetElement(0).AddText("The quarterly report is ready.");
const second = Api.CreateParagraph();
second.AddText("Please review it before the meeting.");
doc.Push(second);

let text = "";
const visitor = doc.GetDocumentVisitor();
visitor.Text = function (piece) {
	text += piece;
};
visitor.ParagraphEnd = function () {
	text += " ";
};
visitor.Traverse();

const words = text.split(/\s+/).filter(function (word) {
	return word !== "";
});
const result = Api.CreateParagraph();
result.AddText("Words: " + words.length);
doc.Push(result);
```
