# SetBottomMargin

Sets the bottom margin of the sheet.

## Syntax

```javascript
expression.SetBottomMargin(margin);
```

`expression` - A variable that represents an [ApiWorksheet](../ApiWorksheet.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| margin | Required | number |  | The bottom margin size measured in millimeters. |

## Returns

boolean

## Example

Define the bottom page margin for a sheet in a spreadsheet.

```javascript editor-xlsx
// How do I set the bottom margin of a worksheet in a spreadsheet?

// Adjust the spacing at the bottom of the printed page in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.SetBottomMargin(25.1);
let bottomMargin = worksheet.GetBottomMargin();
worksheet.GetRange("A1").SetValue("Bottom margin: " + bottomMargin + " mm");
```
