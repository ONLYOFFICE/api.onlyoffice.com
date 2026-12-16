# SetVisible

Sets the state of sheet visibility.

## Syntax

```javascript
expression.SetVisible(isVisible);
```

`expression` - A variable that represents an [ApiWorksheet](../ApiWorksheet.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| isVisible | Required | boolean |  | Specifies if the sheet is visible or not. |

## Returns

boolean

## Example

Display or conceal a sheet in a spreadsheet.

```javascript editor-xlsx
// How do I make a sheet visible or hidden from other users in a spreadsheet?

// Control whether a sheet appears in the tab list or remains inaccessible in a spreadsheet.

let worksheet = Api.GetActiveSheet();
Api.AddSheet("Archive");
let archive = Api.GetSheet("Archive");
worksheet.SetActive();
archive.SetVisible(false);
worksheet.GetRange("A1").SetValue("The Archive sheet is hidden.");
```
