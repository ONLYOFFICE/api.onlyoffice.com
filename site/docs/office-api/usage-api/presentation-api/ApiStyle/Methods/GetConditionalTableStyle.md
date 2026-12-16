# GetConditionalTableStyle

Returns a set of formatting properties which will be conditionally applied to the parts of a table that match the requirement specified in the sType parameter.

## Syntax

```javascript
expression.GetConditionalTableStyle(sType);
```

`expression` - A variable that represents an [ApiStyle](../ApiStyle.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| sType | Optional | [TableStyleOverrideType](../../Enumeration/TableStyleOverrideType.md) | "wholeTable" | The table part which the formatting properties must be applied to. |

## Returns

[ApiTableStylePr](../../ApiTableStylePr/ApiTableStylePr.md)

## Example

Get a conditional formatting part of a presentation table style.

```javascript editor-pptx
// The returned part keeps the table properties applied to the matching region of a table.

// Set orange borders for the wholeTable part and display the part type in the first cell.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
const table = Api.CreateTable(3, 3);
const style = presentation.GetStyle("Medium Style 2 - Accent 1");
table.SetStyle(style);
const wholeTable = style.GetConditionalTableStyle("wholeTable");
const tablePr = wholeTable.GetTablePr();
tablePr.SetTableBorderAll("single", 1, Api.CreateSolidFill(Api.RGB(255, 111, 61)));
wholeTable.SetTablePr(tablePr);
const paragraph = Api.CreateParagraph();
paragraph.AddText("Conditional style part: " + wholeTable.GetType());
table.GetCell(0, 0).GetContent().Push(paragraph);
slide.RemoveAllObjects();
slide.AddObject(table);
```
