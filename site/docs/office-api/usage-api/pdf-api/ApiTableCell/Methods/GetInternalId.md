# GetInternalId

Returns an internal ID of the current table cell. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened.

## Syntax

```javascript
expression.GetInternalId();
```

`expression` - A variable that represents an [ApiTableCell](../ApiTableCell.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string

## Example

Get the internal identifier of a table cell in a PDF.

```javascript editor-pdf
// Identify a specific table cell by the ID that the editor assigns to it in a PDF.

// Display the internal ID of the first table cell, which stays valid only while the PDF is open.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(2, 4);
const row = table.GetRow(0);
const cell = row.GetCell(0);
const content = cell.GetContent();
const paragraph = Api.CreateParagraph();
const internalId = cell.GetInternalId();
paragraph.AddText("Cell internal ID: " + internalId);
content.Push(paragraph);

page.AddObject(table);
```
