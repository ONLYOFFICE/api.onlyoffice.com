# TableCell

A hook called when the traversal enters a table cell.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.TableCell(cell, start, end);
```

`expression` - A variable that represents an [ApiPresentationVisitor](../ApiPresentationVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| cell | Required | [ApiTableCell](../../ApiTableCell/ApiTableCell.md) |  | The table cell. |
| start | Optional | number |  | With a selection traversal of a partly selected cell, the index of the first selected element of the cell content (a paragraph, a table, a block content control); undefined when the whole cell is traversed. |
| end | Optional | number |  | With a selection traversal of a partly selected cell, the index of the last selected element of the cell content, inclusive; undefined when the whole cell is traversed. |

## Returns

boolean

## Example

Shade the table cells that contain a word in a presentation with a presentation visitor.

```javascript editor-pptx
// The TableCell hook receives each table cell before its content is visited.

// Fill a table with task states and shade the cells with the "Done" text.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const table = Api.CreateTable(2, 2);
table.SetPosition(608400, 1267200);
slide.AddObject(table);
table.GetCell(0, 0).GetContent().GetElement(0).AddText("Design");
table.GetCell(0, 1).GetContent().GetElement(0).AddText("Done");
table.GetCell(1, 0).GetContent().GetElement(0).AddText("Testing");
table.GetCell(1, 1).GetContent().GetElement(0).AddText("In progress");

const visitor = presentation.GetVisitor();
visitor.TableCell = function (cell) {
	if (cell.GetContent().GetElement(0).GetText().indexOf("Done") !== -1)
		cell.SetShd(Api.CreateShd("clear", Api.Color("#E2EFDA")));
	return true;
};
visitor.Traverse();
```
