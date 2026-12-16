# SetRightMargin

Sets the right margin of the sheet.

## Syntax

```javascript
expression.SetRightMargin(margin);
```

`expression` - A variable that represents an [ApiWorksheet](../ApiWorksheet.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| margin | Required | number |  | The right margin size measured in millimeters. |

## Returns

boolean

## Example

Set the right margin width for printed pages in a spreadsheet.

```javascript editor-xlsx
// How do I control the empty space along the right edge when printing in a spreadsheet?

// Determine how much blank space appears between your data and the right page boundary in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.SetRightMargin(20.8);
let rightMargin = worksheet.GetRightMargin();
worksheet.GetRange("A1").SetValue("Right margin: " + rightMargin + " mm");
```
