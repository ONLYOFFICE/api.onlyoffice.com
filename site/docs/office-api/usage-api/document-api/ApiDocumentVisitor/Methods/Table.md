# Table

A hook called when the traversal enters a table.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Table(table);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| table | Required | [ApiTable](../../ApiTable/ApiTable.md) |  | The table. |

## Returns

boolean

## Example

Report the number of rows of every table in a document with a document visitor.

```javascript editor-docx
// The Table hook receives each table, and returning true skips its rows, cells and text.

// Add two tables and write the row count of each table into a new paragraph.

const doc = Api.GetDocument();
const small = Api.CreateTable(2, 2);
small.SetStyle(doc.GetStyle("Bordered"));
doc.Push(small);
const large = Api.CreateTable(4, 3);
large.SetStyle(doc.GetStyle("Bordered"));
doc.Push(large);

const rows = [];
const visitor = doc.GetDocumentVisitor();
visitor.Table = function (table) {
	rows.push(table.GetRowsCount());
	return true;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Rows per table: " + rows.join(", "));
doc.Push(result);
```
