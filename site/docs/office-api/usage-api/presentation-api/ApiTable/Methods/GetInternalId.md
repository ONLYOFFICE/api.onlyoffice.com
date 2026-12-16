# GetInternalId

Returns an internal ID of the current table. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened.

## Syntax

```javascript
expression.GetInternalId();
```

`expression` - A variable that represents an [ApiTable](../ApiTable.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string

## Example

Get the internal identifier of the table in a presentation.

```javascript editor-pptx
// Useful for getting a unique identifier of a table.

// Create a table and display its internal id in the first cell.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
const table = Api.CreateTable(2, 2);
const id = table.GetInternalId();
const cell = table.GetCell(0, 0);
const paragraph = Api.CreateParagraph();
paragraph.AddText("Table id: " + id);
cell.GetContent().Push(paragraph);
slide.RemoveAllObjects();
slide.AddObject(table);
```
