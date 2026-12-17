# GetFontFamily

从当前文本属性返回字体系列。

如果字体是通过主题设置的，此方法会自动从主题计算字体。

继承自 [ApiTextPr.GetFontFamily](../../ApiTextPr/Methods/GetFontFamily.md)。

## 语法

```javascript
expression.GetFontFamily(fontSlot);
```

`expression` - 表示 [ApiRun](../ApiRun.md) 类（文本块）的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| fontSlot | 可选 | "ascii" \| "eastAsia" \| "hAnsi" \| "cs" | "ascii" | 字体槽。如果未指定此参数，则使用 "ascii" 值。 |

## 返回值

string \| null \| undefined

## 示例

读取电子表格中分配给文本的字体系列名称。

```javascript editor-xlsx
// How do I find out which font family is used for text in a spreadsheet?

// Display the typeface name stored in a text style inside a shape in a spreadsheet.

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
textProps.SetFontFamily("Arial");
paragraph = Api.CreateParagraph();
let fontFamily = textProps.GetFontFamily();
paragraph.AddText("Font family: " + fontFamily);
content.Push(paragraph);
```
