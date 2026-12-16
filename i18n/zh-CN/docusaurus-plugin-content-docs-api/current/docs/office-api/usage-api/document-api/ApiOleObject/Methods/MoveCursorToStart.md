# MoveCursorToStart

将光标移动到当前绘图之前。要将光标移动到形状的文本中，请使用 GetDocContent 返回的内容的 MoveCursorToStart 或 MoveCursorToEnd 方法。

继承自 [ApiDrawing.MoveCursorToStart](../../ApiDrawing/Methods/MoveCursorToStart.md)。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiOleObject](../ApiOleObject.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中绘图之前。

```javascript editor-docx
// To move the cursor into the shape text, call the MoveCursorToStart method of the content returned by GetDocContent.

// Enter text right before the inline shape.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
let fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
let stroke = Api.CreateStroke(0, Api.CreateNoFill());
let drawing = Api.CreateShape("rect", 1908000, 540000, fill, stroke);
paragraph.AddDrawing(drawing);
drawing.MoveCursorToStart();
doc.EnterText("Text before the shape. ");
```
