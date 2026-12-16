# BlockLevelSdt

遍历进入块级内容控件时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.BlockLevelSdt(contentControl, start, end);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| contentControl | 必需 | [ApiBlockLvlSdt](../../ApiBlockLvlSdt/ApiBlockLvlSdt.md) |  | 内容控件。 |
| start | 可选 | number |  | 按选区遍历部分选中的内容控件时，为内容控件中第一个选中元素（段落、表格、块级内容控件）的索引；遍历整个内容控件时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的内容控件时，为内容控件中最后一个选中元素的索引（包含该元素）；遍历整个内容控件时为 undefined。 |

## 返回值

boolean

## 示例

使用文档访问者列出文档中块级内容控件的标签。

```javascript editor-docx
// The BlockLevelSdt hook receives each block content control, and returning true skips its content.

// Add two tagged content controls and write their tags into a new paragraph.

const doc = Api.GetDocument();
const address = Api.CreateBlockLvlSdt();
address.SetTag("address");
address.GetContent().GetElement(0).AddText("Company address");
doc.Push(address);
const phone = Api.CreateBlockLvlSdt();
phone.SetTag("phone");
phone.GetContent().GetElement(0).AddText("Phone number");
doc.Push(phone);

const tags = [];
const visitor = doc.GetDocumentVisitor();
visitor.BlockLevelSdt = function (contentControl) {
	tags.push(contentControl.GetTag());
	return true;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Content control tags: " + tags.join(", "));
doc.Push(result);
```
