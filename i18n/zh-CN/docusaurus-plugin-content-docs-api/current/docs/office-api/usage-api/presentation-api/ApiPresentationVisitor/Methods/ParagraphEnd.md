# ParagraphEnd

遍历离开段落时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.ParagraphEnd(paragraph, start, end);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| paragraph | 必需 | [ApiParagraph](../../ApiParagraph/ApiParagraph.md) |  | 段落。 |
| start | 可选 | number |  | 按选区遍历部分选中的段落时，为段落中第一个选中元素（文本块、超链接、内联内容控件等）的索引；遍历整个段落时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的段落时，为段落中最后一个选中元素的索引（包含该元素）；遍历整个段落时为 undefined。 |

## 返回值

boolean

## 示例

使用演示文稿访问者查找演示文稿中最长的段落。

```javascript editor-pptx
// The ParagraphEnd hook is called after all the text of a paragraph has been visited.

// Add a shape with three paragraphs, measure the text of each one and make the longest paragraph italic.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 80 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
const content = shape.GetDocContent();
content.GetElement(0).AddText("Goals");
const texts = ["Increase the sales in all regions", "Hire staff"];
for (let i = 0; i < texts.length; ++i) {
	const paragraph = Api.CreateParagraph();
	paragraph.AddText(texts[i]);
	content.Push(paragraph);
}
slide.AddObject(shape);

let length = 0;
let maxLength = -1;
let longest = null;
const visitor = presentation.GetVisitor();
visitor.Paragraph = function () {
	length = 0;
	return false;
};
visitor.Text = function (text) {
	length += text.length;
};
visitor.ParagraphEnd = function (paragraph) {
	if (length > maxLength) {
		maxLength = length;
		longest = paragraph;
	}
};
visitor.Traverse();

longest.SetItalic(true);
```
