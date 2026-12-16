# Text

以文本块的文本调用的钩子函数。相互连续的字母、空格、制表符（"\t"）和换行符（"\n"）作为一个字符串传入；文本块中的任何其他元素都会将文本拆分为多次调用。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Text(text);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| text | 必需 | string |  | 文本。 |

## 返回值

boolean

## 示例

使用演示文稿访问者统计演示文稿（包括演讲者备注）的单词数。

```javascript editor-pptx
// The Text hook receives the text of all runs, and with the notes option it also receives the text of the speaker notes.

// Add a shape and notes to a slide, count their words and write the result into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
shape.GetDocContent().GetElement(0).AddText("The quarterly report is ready.");
slide.AddObject(shape);
slide.AddNotesText("Please review it before the meeting.");

let text = "";
const visitor = presentation.GetVisitor();
visitor.Text = function (piece) {
	text += piece;
};
visitor.ParagraphEnd = function () {
	text += " ";
};
visitor.Traverse({notes: true});

const words = text.split(/\s+/).filter(function (word) {
	return word !== "";
});
const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Words: " + words.length);
slide.AddObject(result);
```
