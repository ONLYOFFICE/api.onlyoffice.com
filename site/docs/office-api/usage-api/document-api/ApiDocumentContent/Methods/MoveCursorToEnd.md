# MoveCursorToEnd

Moves the cursor to the end of the current document content. For example, the content of a header, footer, footnote, table cell or shape.

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiDocumentContent](../ApiDocumentContent.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the end of the footnote content in a document.

```javascript editor-docx
// The cursor is placed after the last character of the footnote text.

// Append more text to the footnote at the cursor position.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Document Builder");
paragraph.MoveCursorToEnd();
let footnote = doc.AddFootnote();
footnote.GetElement(0).AddText("Footnote text.");
footnote.MoveCursorToEnd();
doc.EnterText(" More text added at the end of the footnote.");
```
