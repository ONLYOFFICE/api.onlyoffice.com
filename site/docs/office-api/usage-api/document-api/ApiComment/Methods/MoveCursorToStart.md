# MoveCursorToStart

Moves the cursor to the start of the text the current comment is attached to.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiComment](../ApiComment.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of the commented text in a document.

```javascript editor-docx
// The cursor is placed where the text the comment is attached to begins.

// Insert a word where the commented text starts.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("Builder")[0];
let comment = range.AddComment("Check this word.", "John Smith");
comment.MoveCursorToStart();
doc.EnterText("Document ");
```
