# MoveCursorToEnd

Moves the cursor to the end of the current run.

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiRun](../ApiRun.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the end of a text run in a document.

```javascript editor-docx
// The cursor is placed after the last character of the run, even if the run is in the middle of a paragraph.

// Insert text at the end of the bold run.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("Regular text. ");
let run = Api.CreateRun();
run.SetBold(true);
run.AddText("Bold text.");
paragraph.AddElement(run);
paragraph.AddText(" Regular text again.");
run.MoveCursorToEnd();
doc.EnterText(" End of the run.");
```
