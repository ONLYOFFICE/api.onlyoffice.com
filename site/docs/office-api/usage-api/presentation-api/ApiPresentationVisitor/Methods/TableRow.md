# TableRow

A hook called when the traversal enters a table row.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.TableRow(row);
```

`expression` - A variable that represents an [ApiPresentationVisitor](../ApiPresentationVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| row | Required | [ApiTableRow](../../ApiTableRow/ApiTableRow.md) |  | The table row. |

## Returns

boolean

## Example

Number the rows of every table in a presentation with a presentation visitor.

```javascript editor-pptx
// The TableRow hook is called for each table row before its cells are visited.

// Add a table to a slide and write the row number into the first cell of each row.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const table = Api.CreateTable(3, 2);
table.SetPosition(608400, 1267200);
slide.AddObject(table);

const visitor = presentation.GetVisitor();
visitor.TableRow = function (row) {
	row.GetCell(0).GetContent().GetElement(0).AddText("Row " + (row.GetIndex() + 1));
	return true;
};
visitor.Traverse();
```
