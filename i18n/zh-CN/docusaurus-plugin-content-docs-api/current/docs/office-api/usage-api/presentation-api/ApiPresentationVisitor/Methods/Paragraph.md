# Paragraph

遍历进入段落时调用的钩子函数。为其指定一个函数即可处理段落。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Paragraph(paragraph, start, end);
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

使用演示文稿访问者将演示文稿中所有包含指定单词的段落设为粗体。

```javascript editor-pptx
// The Paragraph hook receives the paragraphs of shapes, tables and other drawings on all slides.

// Add shapes to two slides and make bold the paragraphs that contain the word "Deadline".

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const plan = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
plan.SetPosition(608400, 1267200);
plan.GetDocContent().GetElement(0).AddText("Deadline: March 31");
slide.AddObject(plan);
const second = Api.CreateSlide();
presentation.AddSlide(second);
const tasks = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
tasks.SetPosition(608400, 1267200);
const content = tasks.GetDocContent();
content.GetElement(0).AddText("Collect the feedback");
const deadline = Api.CreateParagraph();
deadline.AddText("Deadline: April 15");
content.Push(deadline);
second.AddObject(tasks);

const visitor = presentation.GetVisitor();
visitor.Paragraph = function (paragraph) {
	if (paragraph.GetText().indexOf("Deadline") !== -1)
		paragraph.SetBold(true);
	return true;
};
visitor.Traverse();
```
