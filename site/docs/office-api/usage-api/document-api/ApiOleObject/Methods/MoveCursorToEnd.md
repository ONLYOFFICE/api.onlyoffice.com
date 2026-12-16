# MoveCursorToEnd

Moves the cursor after the current drawing. To move the cursor into the text of a shape, use the MoveCursorToStart or MoveCursorToEnd method of the content returned by GetDocContent.

Inherited from [ApiDrawing.MoveCursorToEnd](../../ApiDrawing/Methods/MoveCursorToEnd.md).

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiOleObject](../ApiOleObject.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor after a drawing in a document.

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
