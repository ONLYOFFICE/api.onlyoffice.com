# MoveCursorToStart

Moves the cursor to the start of the current range.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiRange](../ApiRange.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a text range in a document.

```javascript editor-docx
// The selection is removed and the cursor is placed before the first character of the range.

// Insert a word right before the found range.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("Builder")[0];
range.MoveCursorToStart();
doc.EnterText("Document ");
```
