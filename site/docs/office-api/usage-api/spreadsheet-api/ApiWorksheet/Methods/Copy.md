# Copy

Copies the current sheet to another location in the workbook. The copy becomes active unless the current sheet is hidden. The copy is named after the current sheet with the next free number in parentheses, for example "Sheet1 (2)". If neither the "before" nor the "after" parameter is specified, the copy is placed after the current sheet.

## Syntax

```javascript
expression.Copy(before, after);
```

`expression` - A variable that represents an [ApiWorksheet](../ApiWorksheet.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| before | Optional | [ApiWorksheet](../../ApiWorksheet/ApiWorksheet.md) |  | The sheet before which the copy will be placed. You cannot specify "before" if you specify "after". |
| after | Optional | [ApiWorksheet](../../ApiWorksheet/ApiWorksheet.md) |  | The sheet after which the copy will be placed. You cannot specify "after" if you specify "before". |

## Returns

[ApiWorksheet](../../ApiWorksheet/ApiWorksheet.md) \| null

## Example

Copy a sheet with its data and formatting to another position in a spreadsheet.

```javascript editor-xlsx
// How do I duplicate a sheet in a spreadsheet?

// Create a sheet for each month from a template sheet in a spreadsheet.

let template = Api.GetActiveSheet();
template.SetName("Template");
template.GetRange("A1").SetValue("Month");
template.GetRange("B1").SetValue("Revenue");
template.GetRange("A1:B1").SetBold(true);
let january = template.Copy();
january.SetName("January");
january.GetRange("A2").SetValue("January");
let february = template.Copy(undefined, january);
february.SetName("February");
february.GetRange("A2").SetValue("February");
let copyBefore = template.Copy(template);
copyBefore.GetRange("A2").SetValue("The copy before the template is named " + copyBefore.GetName());
```
