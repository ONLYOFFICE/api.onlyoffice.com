# GetInternalId

Returns an internal ID of the current table row. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened.

## Syntax

```javascript
expression.GetInternalId();
```

`expression` - A variable that represents an [ApiTableRow](../ApiTableRow.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string

## Example

Read the unique identifier assigned to a table row in a document.

```javascript editor-docx
// How do I obtain the built-in identifier that distinguishes one row from another in a document?

// Capture the hidden ID of a table row for tracking or comparison purposes in a document.

const doc = Api.GetDocument();
const table = Api.CreateTable(3, 3);
table.SetWidth('percent', 100);
doc.Push(table);

for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
	const colIndex = rowIndex;
	const cell = table.GetCell(rowIndex, colIndex);
	const cellParagraph = cell.GetContent().GetElement(0);
	const internalId = table.GetRow(rowIndex).GetInternalId();
	cellParagraph.AddText('This row internal ID: ' + internalId);
}
```
