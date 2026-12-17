# SetInCellDropdown

Sets whether data validation displays a drop-down list that contains acceptable values.

## Syntax

```javascript
expression.SetInCellDropdown(InCellDropdown);
```

`expression` - A variable that represents an [ApiValidation](../ApiValidation.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| InCellDropdown | Required | boolean |  | Specifies whether to display a drop-down list. |

## Returns

This method doesn't return any data.

## Example

Enable or disable the drop-down arrow that lets users pick from allowed values in a spreadsheet.

```javascript editor-xlsx
// How do I hide the selectable list of a cell that has a list-based validation rule in a spreadsheet?

// Let users type a valid value without a clickable menu of options in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("A1");
let validation = range.GetValidation();
validation.Add("xlValidateList", null, null, "Apple,Banana,Cherry");
validation.SetInCellDropdown(false);
worksheet.GetRange("B1").SetValue("Dropdown is disabled for A1");
```
