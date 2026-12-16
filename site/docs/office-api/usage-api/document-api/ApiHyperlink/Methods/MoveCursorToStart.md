# MoveCursorToStart

Moves the cursor to the start of the current hyperlink.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiHyperlink](../ApiHyperlink.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a hyperlink in a document.

```javascript editor-docx
// Text entered at this position becomes part of the hyperlink.

// Complete the hyperlink text by adding a word before it.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("website");
let hyperlink = paragraph.AddHyperlink("https://www.onlyoffice.com", "ONLYOFFICE website");
hyperlink.MoveCursorToStart();
doc.EnterText("ONLYOFFICE ");
```
