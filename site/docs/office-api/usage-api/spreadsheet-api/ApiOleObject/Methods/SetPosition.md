# SetPosition

Changes the position for the drawing object.

:::note
The horizontal and vertical offsets are calculated within the limits of the specified column and row cells only. If this value exceeds the cell width or height, another vertical/horizontal position will be set.
:::

Inherited from [ApiDrawing.SetPosition](../../ApiDrawing/Methods/SetPosition.md).

## Syntax

```javascript
expression.SetPosition(fromCol, colOffset, fromRow, rowOffset);
```

`expression` - A variable that represents an [ApiOleObject](../ApiOleObject.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| fromCol | Required | number |  | The number of the column where the beginning of the drawing object will be placed. |
| colOffset | Required | [EMU](../../Enumeration/EMU.md) |  | The offset from the fromCol column to the left part of the drawing object measured in English measure units. |
| fromRow | Required | number |  | The number of the row where the beginning of the drawing object will be placed. |
| rowOffset | Required | [EMU](../../Enumeration/EMU.md) |  | The offset from the fromRow row to the upper part of the drawing object measured in English measure units. |

## Returns

This method doesn't return any data.

## Example

Place a drawing at a specific location relative to the cells in a spreadsheet.

```javascript editor-xlsx
// How do I control exactly where a drawing appears in a spreadsheet?

// Reposition a shape by anchoring it to a chosen cell column and row in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
let stroke = Api.CreateStroke(0, Api.CreateNoFill());
let drawing = worksheet.AddShape("flowChartOnlineStorage", 60 * 36000, 35 * 36000, fill, stroke, 0, 2 * 36000, 0, 3 * 36000);
drawing.SetSize(120 * 36000, 70 * 36000);
drawing.SetPosition(0, 2 * 36000, 2, 3 * 36000);
```
