# MoveCursorToEnd

Moves the cursor to the end of the text the current comment is attached to.

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiComment](../ApiComment.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the end of the commented text in a document.

```javascript editor-docx
// The cursor is placed where the text the comment is attached to ends.

// Insert a word where the commented text ends.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("ONLYOFFICE")[0];
let comment = range.AddComment("Check this word.", "John Smith");
comment.MoveCursorToEnd();
doc.EnterText(" Document");
```
