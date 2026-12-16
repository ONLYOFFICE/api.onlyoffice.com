# MoveCursorToEnd

Moves the cursor to the end of the current range.

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiRange](../ApiRange.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the end of a text range in a document.

```javascript editor-docx
// The selection is removed and the cursor is placed after the last character of the range.

// Insert a word right after the found range.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("ONLYOFFICE")[0];
range.MoveCursorToEnd();
doc.EnterText(" Document");
```
