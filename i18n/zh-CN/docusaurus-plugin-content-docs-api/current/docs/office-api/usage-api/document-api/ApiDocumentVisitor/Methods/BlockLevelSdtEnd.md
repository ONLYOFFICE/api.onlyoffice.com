# BlockLevelSdtEnd

遍历离开块级内容控件时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.BlockLevelSdtEnd(contentControl, start, end);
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

使用文档访问者统计块级内容控件内部和外部的段落数。

```javascript editor-docx
// The BlockLevelSdt and BlockLevelSdtEnd hooks enclose the content of a content control.

// Add a plain paragraph and a content control with two paragraphs, then write both counts into a new paragraph.

const doc = Api.GetDocument();
doc.GetElement(0).AddText("A plain paragraph.");
const contentControl = Api.CreateBlockLvlSdt();
contentControl.GetContent().GetElement(0).AddText("The first paragraph in the content control.");
const second = Api.CreateParagraph();
second.AddText("The second paragraph in the content control.");
contentControl.GetContent().Push(second);
doc.Push(contentControl);

let depth = 0;
let inside = 0;
let outside = 0;
const visitor = doc.GetDocumentVisitor();
visitor.BlockLevelSdt = function () {
	depth += 1;
	return false;
};
visitor.BlockLevelSdtEnd = function () {
	depth -= 1;
};
visitor.Paragraph = function () {
	if (depth > 0)
		inside += 1;
	else
		outside += 1;
	return true;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Paragraphs inside content controls: " + inside + ", outside: " + outside);
doc.Push(result);
```
