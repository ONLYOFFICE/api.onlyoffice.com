# SlideEnd

遍历离开幻灯片时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.SlideEnd(slide);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| slide | 必需 | [ApiSlide](../../ApiSlide/ApiSlide.md) |  | 幻灯片。 |

## 返回值

boolean

## 示例

使用演示文稿访问者统计每张幻灯片的段落数。

```javascript editor-pptx
// The SlideEnd hook is called after all the drawings and text of a slide have been visited.

// Add shapes to two slides, count the paragraphs of each slide and write the counts into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const intro = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
intro.SetPosition(608400, 1267200);
intro.GetDocContent().GetElement(0).AddText("Introduction");
slide.AddObject(intro);
const second = Api.CreateSlide();
presentation.AddSlide(second);
const list = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
list.SetPosition(608400, 1267200);
const content = list.GetDocContent();
content.GetElement(0).AddText("Goals");
const next = Api.CreateParagraph();
next.AddText("Timeline");
content.Push(next);
second.AddObject(list);

const counts = [];
let paragraphs = 0;
const visitor = presentation.GetVisitor();
visitor.Slide = function () {
	paragraphs = 0;
	return false;
};
visitor.Paragraph = function () {
	paragraphs += 1;
	return true;
};
visitor.SlideEnd = function () {
	counts.push(paragraphs);
};
visitor.Traverse();

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Paragraphs per slide: " + counts.join(", "));
slide.AddObject(result);
```
