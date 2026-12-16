# GetFontFamily

从当前文本属性返回字体系列。

如果字体是通过主题设置的，此方法会自动从主题计算字体。

继承自 [ApiTextPr.GetFontFamily](../../ApiTextPr/Methods/GetFontFamily.md)。

## 语法

```javascript
expression.GetFontFamily(fontSlot);
```

`expression` - 表示 [ApiRangeTextPr](../ApiRangeTextPr.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| fontSlot | 可选 | "ascii" \| "eastAsia" \| "hAnsi" \| "cs" | "ascii" | 字体槽。如果未指定此参数，则使用 "ascii" 值。 |

## 返回值

string \| null \| undefined

## 示例

读取文档中文本运行使用的字体名称。

```javascript editor-docx
// How do I find out which font family is applied to a piece of text in a document?

// Inspect a text run to discover what font is currently set for it in a document.

let doc = Api.GetDocument();
let myNewRunStyle = doc.CreateStyle("My New Run Style", "run");
let textPr = myNewRunStyle.GetTextPr();
textPr.SetCaps(true);
textPr.SetFontFamily("Calibri Light");
let paragraph = doc.GetElement(0);
let run = Api.CreateRun();
run.AddText("This is just a sample text. ");
run.AddText("The text properties are changed and the style is added to the paragraph. ");
paragraph.AddElement(run);
run = Api.CreateRun();
run.SetStyle(myNewRunStyle);
run.AddText("This is a text run with its own style.");
textPr = run.GetTextPr();
textPr.SetFontFamily("Arial");
paragraph.AddElement(run);
paragraph = Api.CreateParagraph();
let fontFamily = textPr.GetFontFamily();
paragraph.AddText("Font family: " + fontFamily);
doc.Push(paragraph);
```
