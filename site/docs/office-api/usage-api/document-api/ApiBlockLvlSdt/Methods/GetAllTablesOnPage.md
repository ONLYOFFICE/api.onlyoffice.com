# GetAllTablesOnPage

Returns a collection of tables on a given absolute page.

:::note
This method can be a little bit slow, because it runs the document calculation process to arrange tables on the specified page.
:::

## Syntax

```javascript
expression.GetAllTablesOnPage(page);
```

`expression` - A variable that represents an [ApiBlockLvlSdt](../ApiBlockLvlSdt.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| page | Required | number |  | Page number. If it is not specified, an empty array will be returned. |

## Returns

[ApiTable](../../ApiTable/ApiTable.md)[]

## Example

Retrieve all tables on a page inside a content control in a document.

```javascript editor-docx
// How do I get all tables on a specific page inside a content control in a document?

// Collect every table from a content control on a given page to edit them in a document.

let doc = Api.GetDocument();
let blockLvlSdt = Api.CreateBlockLvlSdt();
let tableStyle = doc.CreateStyle("CustomTableStyle", "table");
tableStyle.SetBasedOn(doc.GetStyle("Bordered"));

let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(tableStyle);
blockLvlSdt.AddElement(table, 0);

table = Api.CreateTable(2, 2);
table.SetWidth("percent", 100);
table.SetStyle(tableStyle);
blockLvlSdt.AddElement(table, 1);
doc.AddElement(0, blockLvlSdt);

let tablesOnPage = blockLvlSdt.GetAllTablesOnPage(0);
let cell = tablesOnPage[0].GetRow(1).GetCell(0);
tablesOnPage[0].RemoveRow(cell);
```
