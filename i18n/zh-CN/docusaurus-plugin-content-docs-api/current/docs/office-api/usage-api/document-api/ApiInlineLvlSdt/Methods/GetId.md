# GetId

返回当前内容控件的唯一 ID。与 [ApiInlineLvlSdt#GetInternalId](../../ApiInlineLvlSdt/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。

## 语法

```javascript
expression.GetId();
```

`expression` - 表示 [ApiInlineLvlSdt](../ApiInlineLvlSdt.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

number

## 示例

读取分配给文档中内联内容控件的标识符。

```javascript editor-docx
// How do I retrieve the ID of an inline content control in a document?

// Verify the custom ID set on an inline content control by printing it to the page in a document.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
let inlineLvlSdt = Api.CreateInlineLvlSdt();
let run = Api.CreateRun();
run.AddText("This is an inline text content control with an ID set to it.");
inlineLvlSdt.AddElement(run, 0);
inlineLvlSdt.SetId(1234567890);
paragraph.AddInlineLvlSdt(inlineLvlSdt);
let contentControlId = inlineLvlSdt.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Id: " + contentControlId);
doc.Push(paragraph);
```
