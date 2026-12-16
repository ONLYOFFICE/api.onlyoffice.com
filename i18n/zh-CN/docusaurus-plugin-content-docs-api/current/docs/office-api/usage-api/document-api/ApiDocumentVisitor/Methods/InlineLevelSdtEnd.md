# InlineLevelSdtEnd

遍历离开内联内容控件时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.InlineLevelSdtEnd(contentControl, start, end);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| contentControl | 必需 | [ApiInlineLvlSdt](../../ApiInlineLvlSdt/ApiInlineLvlSdt.md) |  | 内容控件。 |
| start | 可选 | number |  | 按选区遍历部分选中的内容控件时，为内容控件内部第一个选中元素（文本块、超链接等）的索引；遍历整个内容控件时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的内容控件时，为内容控件内部最后一个选中元素的索引（包含该元素）；遍历整个内容控件时为 undefined。 |

## 返回值

boolean

## 示例

使用文档访问者收集每个内联内容控件的文本。

```javascript editor-docx
// The InlineLevelSdtEnd hook is called after all the text inside an inline content control has been visited.

// Add two inline content controls and write the tag and text of each one into a new paragraph.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
paragraph.AddText("Invoice for ");
const customer = Api.CreateInlineLvlSdt();
customer.SetTag("customer");
customer.AddText("ONLYOFFICE");
paragraph.AddInlineLvlSdt(customer);
paragraph.AddText(", total ");
const total = Api.CreateInlineLvlSdt();
total.SetTag("total");
total.AddText("$250");
paragraph.AddInlineLvlSdt(total);

const entries = [];
let text = "";
const visitor = doc.GetDocumentVisitor();
visitor.InlineLevelSdt = function () {
	text = "";
	return false;
};
visitor.Text = function (piece) {
	text += piece;
};
visitor.InlineLevelSdtEnd = function (contentControl) {
	entries.push(contentControl.GetTag() + " = " + text);
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText(entries.join("; "));
doc.Push(result);
```
