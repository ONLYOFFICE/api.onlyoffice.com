# InlineLevelSdt

遍历进入内联内容控件时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.InlineLevelSdt(contentControl, start, end);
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

使用文档访问者列出文档中内联内容控件的标签。

```javascript editor-docx
// The InlineLevelSdt hook receives each inline content control inside a paragraph.

// Add two tagged inline content controls to a paragraph and write their tags into a new paragraph.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
paragraph.AddText("Dear ");
const name = Api.CreateInlineLvlSdt();
name.SetTag("name");
name.AddText("John Smith");
paragraph.AddInlineLvlSdt(name);
paragraph.AddText(", your order ");
const order = Api.CreateInlineLvlSdt();
order.SetTag("order");
order.AddText("No. 1024");
paragraph.AddInlineLvlSdt(order);
paragraph.AddText(" has been shipped.");

const tags = [];
const visitor = doc.GetDocumentVisitor();
visitor.InlineLevelSdt = function (contentControl) {
	tags.push(contentControl.GetTag());
	return true;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Inline content control tags: " + tags.join(", "));
doc.Push(result);
```
