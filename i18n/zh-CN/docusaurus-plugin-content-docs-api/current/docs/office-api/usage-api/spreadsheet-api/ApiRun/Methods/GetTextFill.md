# GetTextFill

获取当前文本属性的文本填充。此方法与 [ApiTextPr#GetFill](../../ApiTextPr/Methods/GetFill.md) 相同。

继承自 [ApiTextPr.GetTextFill](../../ApiTextPr/Methods/GetTextFill.md)。

## 语法

```javascript
expression.GetTextFill();
```

`expression` - 表示 [ApiRun](../ApiRun.md) 类（文本块）的变量。

## 参数

此方法没有任何参数。

## 返回值

[ApiFill](../../ApiFill/ApiFill.md)

## 示例

读取应用于文本运行的填充以检查电子表格中的颜色类型。

```javascript editor-xlsx
// How do I find out what kind of fill is used to color text in a spreadsheet?

// Retrieve the text fill object and identify whether it is a solid, gradient, or other fill in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
let stroke = Api.CreateStroke(0, Api.CreateNoFill());
let shape = worksheet.AddShape("flowChartOnlineStorage", 120 * 36000, 70 * 36000, fill, stroke, 0, 2 * 36000, 0, 3 * 36000);
let content = shape.GetContent();
let paragraph = content.GetElement(0);
let run = Api.CreateRun();
run.AddText("This is just a sample text. ");
run.AddText("The text properties are changed and the style is added to the paragraph. ");
run.AddLineBreak();
paragraph.AddElement(run);
let textProps = run.GetTextPr();
fill = Api.CreateSolidFill(Api.RGB(128, 128, 128));
run.SetTextFill(fill);
paragraph = Api.CreateParagraph();
fill = textProps.GetTextFill();
let type = fill.GetClassType();
paragraph.AddText("Text fill type: " + type);
content.Push(paragraph);
```
