# MoveCursorToStart

Moves the cursor to the start of the current table row. The cursor is placed at the start of the first cell of the row.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiTableRow](../ApiTableRow.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a table row in a document.

```javascript editor-docx
// The cursor is placed at the start of the first cell in the row.

// Enter text into the first cell of the second row.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
let row = table.GetRow(1);
row.MoveCursorToStart();
doc.EnterText("Row 2, first cell");
```
