# MoveCursorToStart

Moves the cursor to the start of the current content control. The cursor is placed inside the content control. To place it before or after the content control, use the MoveCursorOutside method.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiInlineLvlSdt](../ApiInlineLvlSdt.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of an inline content control in a document.

```javascript editor-docx
// The cursor is placed inside the content control. Use the MoveCursorOutside method to place it before or after the control.

// Insert text at the beginning of the content control.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("Text before the content control. ");
let inlineLvlSdt = Api.CreateInlineLvlSdt();
inlineLvlSdt.AddText("content control text");
paragraph.AddInlineLvlSdt(inlineLvlSdt);
inlineLvlSdt.MoveCursorToStart();
doc.EnterText("Start of the ");
```
