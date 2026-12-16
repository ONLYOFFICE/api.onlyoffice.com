# TableRow

A hook called when the traversal enters a table row.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.TableRow(row);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| row | Required | [ApiTableRow](../../ApiTableRow/ApiTableRow.md) |  | The table row. |

## Returns

boolean

## Example

Number the rows of every table in a document with a document visitor.

```javascript editor-docx
// The TableRow hook is called for each row before its cells are visited.

// Add a table and write the row number into the first cell of each row.

const doc = Api.GetDocument();
const table = Api.CreateTable(3, 2);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);

const visitor = doc.GetDocumentVisitor();
visitor.TableRow = function (row) {
	row.GetCell(0).GetContent().GetElement(0).AddText("Row " + (row.GetIndex() + 1));
	return true;
};
visitor.Traverse();
```
