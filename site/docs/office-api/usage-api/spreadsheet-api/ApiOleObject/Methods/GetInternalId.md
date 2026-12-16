# GetInternalId

Returns an internal ID of the current drawing object. The internal ID is valid only for the current editing session: it stays the same while the spreadsheet is open, but it is not saved to the file and can be different after the spreadsheet is reopened.

Inherited from [ApiDrawing.GetInternalId](../../ApiDrawing/Methods/GetInternalId.md).

## Syntax

```javascript
expression.GetInternalId();
```

`expression` - A variable that represents an [ApiOleObject](../ApiOleObject.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string

## Example

Get the internal identifier of a drawing object in a spreadsheet.

```javascript editor-xlsx
// Identify a specific shape by the ID that the editor assigns to it in a spreadsheet.

// Display the internal ID of a shape, which stays valid only while the spreadsheet is open.

let worksheet = Api.GetActiveSheet();
let fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
let stroke = Api.CreateStroke(0, Api.CreateNoFill());
let drawing = worksheet.AddShape("flowChartOnlineStorage", 60 * 36000, 35 * 36000, fill, stroke, 0, 2 * 36000, 0, 3 * 36000);
drawing.SetSize(120 * 36000, 70 * 36000);
drawing.SetPosition(0, 2 * 36000, 1, 3 * 36000);
let internalId = drawing.GetInternalId();
worksheet.SetColumnWidth(0, 15);
worksheet.GetRange("A1").SetValue("Internal ID = " + internalId);
```
