# SetTopMargin

Sets the top margin of the sheet.

## Syntax

```javascript
expression.SetTopMargin(margin);
```

`expression` - A variable that represents an [ApiWorksheet](../ApiWorksheet.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| margin | Required | number |  | The top margin size measured in millimeters. |

## Returns

boolean

## Example

Set the top margin width for printed pages in a spreadsheet.

```javascript editor-xlsx
// How do I control the empty space along the top edge when printing in a spreadsheet?

// Determine how much blank space appears between the top page boundary and your data in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.SetTopMargin(25.1);
let topMargin = worksheet.GetTopMargin();
worksheet.GetRange("A1").SetValue("Top margin: " + topMargin + " mm");
```
