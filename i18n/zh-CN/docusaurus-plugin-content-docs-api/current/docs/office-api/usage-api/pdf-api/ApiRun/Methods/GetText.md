# GetText

从文本块返回文本。

## 语法

```javascript
expression.GetText(options);
```

`expression` - 表示 [ApiRun](../ApiRun.md) 类（文本块）的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| options | 可选 | object |  | 返回文本的格式选项。 |
| options.NewLineSeparator | 可选 | string | '\r' | 定义在结果字符串中如何指定行分隔符。可以使用任何符号。默认分隔符为 “\r”。 |
| options.TabSymbol | 可选 | string | '\t' | 定义在结果字符串中如何指定制表符。可以使用任何符号。默认符号为 “\t”。 |

## 返回值

string

## 示例

从 PDF 中的文本运行提取纯文本内容。

```javascript editor-pdf
// Tabs and line breaks of the run are returned with the specified symbols.

// Read the text of a run in a shape and show it in a new paragraph in a PDF.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("flowChartMagneticTape", 150 * 36000, 65 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);

const docContent = shape.GetContent();
let paragraph = docContent.GetElement(0);
const run = Api.CreateRun();
run.AddText("\tThis is a text run");
paragraph.AddElement(run);
const text = run.GetText({"NewLineSeparator": "\r", "TabSymbol": "\t"});

paragraph = Api.CreateParagraph();
paragraph.AddText("The text of the specified run: " + text);
docContent.Push(paragraph);
page.AddObject(shape);
```
