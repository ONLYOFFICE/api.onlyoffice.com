# MoveCursorToStart

Moves the cursor to the start of the current table cell.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiTableCell](../ApiTableCell.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a table cell in a document.

```javascript editor-docx
// The cursor is placed before the existing text of the cell.

// Insert new text before the cell text.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
let cell = table.GetCell(1, 1);
cell.GetContent().GetElement(0).AddText("Existing text.");
cell.MoveCursorToStart();
doc.EnterText("New text. ");
```
