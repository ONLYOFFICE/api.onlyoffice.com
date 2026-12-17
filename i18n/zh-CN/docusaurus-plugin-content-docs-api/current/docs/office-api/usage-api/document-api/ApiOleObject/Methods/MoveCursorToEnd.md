# MoveCursorToEnd

将光标移动到当前绘图之后。要将光标移动到形状的文本中，请使用 GetDocContent 返回的内容的 MoveCursorToStart 或 MoveCursorToEnd 方法。

继承自 [ApiDrawing.MoveCursorToEnd](../../ApiDrawing/Methods/MoveCursorToEnd.md)。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiOleObject](../ApiOleObject.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中绘图之后。

```javascript editor-docx
// To move the cursor into the shape text, call the MoveCursorToEnd method of the content returned by GetDocContent.

// Enter text right after the inline shape.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("Text before the shape. ");
let fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
let stroke = Api.CreateStroke(0, Api.CreateNoFill());
let drawing = Api.CreateShape("rect", 1908000, 540000, fill, stroke);
paragraph.AddDrawing(drawing);
drawing.MoveCursorToEnd();
doc.EnterText(" Text after the shape.");
```
