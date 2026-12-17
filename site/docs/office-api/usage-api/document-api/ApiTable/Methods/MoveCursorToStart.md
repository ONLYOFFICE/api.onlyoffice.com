# MoveCursorToStart

Moves the cursor to the start of the current table. The cursor is placed at the start of the first cell.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiTable](../ApiTable.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a table in a document.

```javascript editor-docx
// The cursor is placed at the start of the first cell.

// Enter text into the first cell of the table.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
table.MoveCursorToStart();
doc.EnterText("First cell");
```
