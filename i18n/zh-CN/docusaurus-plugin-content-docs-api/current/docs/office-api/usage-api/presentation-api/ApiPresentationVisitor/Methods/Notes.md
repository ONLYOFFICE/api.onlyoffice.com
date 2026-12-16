# Notes

遍历进入演讲者备注页时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Notes(notesPage);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| notesPage | 必需 | [ApiNotesPage](../../ApiNotesPage/ApiNotesPage.md) |  | 演讲者备注页。 |

## 返回值

boolean

## 示例

使用演示文稿访问者收集每张幻灯片的演讲者备注。

```javascript editor-pptx
// The Notes hook is called for the notes page of each slide when the traversal runs with the notes option.

// Add notes to two slides and write the notes text of each slide into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
slide.AddNotesText("Greet the audience.");
const second = Api.CreateSlide();
presentation.AddSlide(second);
second.AddNotesText("Show the budget chart.");

const notesTexts = [];
let slideNumber = 0;
const visitor = presentation.GetVisitor();
visitor.Slide = function (currentSlide) {
	slideNumber = currentSlide.GetSlideIndex() + 1;
	return false;
};
visitor.Notes = function (notesPage) {
	const body = notesPage.GetBodyShape();
	if (body)
		notesTexts.push("slide " + slideNumber + ": " + body.GetDocContent().GetElement(0).GetText().trim());
	return true;
};
visitor.Traverse({notes: true});

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText(notesTexts.join("; "));
slide.AddObject(result);
```
