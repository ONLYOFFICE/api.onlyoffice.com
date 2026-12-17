# MoveCursorToStart

Moves the cursor to the start of the current content control. The cursor is placed inside the content control. To place it before or after the content control, use the MoveCursorOutside method.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiBlockLvlSdt](../ApiBlockLvlSdt.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a block content control in a document.

```javascript editor-docx
// The cursor is placed inside the content control. Use the MoveCursorOutside method to place it before or after the control.

// Insert text at the beginning of the first paragraph in the content control.

let doc = Api.GetDocument();
let blockLvlSdt = Api.CreateBlockLvlSdt();
blockLvlSdt.GetContent().GetElement(0).AddText("Existing text in the content control.");
doc.AddElement(0, blockLvlSdt);
blockLvlSdt.MoveCursorToStart();
doc.EnterText("New text. ");
```
