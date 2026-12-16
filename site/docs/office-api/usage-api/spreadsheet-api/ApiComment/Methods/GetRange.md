# GetRange

Returns the cell to which the current comment is attached.

## Syntax

```javascript
expression.GetRange();
```

`expression` - A variable that represents an [ApiComment](../ApiComment.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[ApiRange](../../ApiRange/ApiRange.md) \| null

## Example

Find the cell to which a comment is attached in a spreadsheet.

```javascript editor-xlsx
// How do I get the cell of a comment in a spreadsheet?

// Highlight the commented cells and list their comments in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B2").SetValue("Revenue");
worksheet.GetRange("B2").AddComment("Check the figures.");
worksheet.GetRange("C4").AddComment("Updated monthly.");
let comments = worksheet.GetComments();
for (let i = 0; i < comments.length; i++) {
	let cell = comments[i].GetRange();
	cell.SetFillColor(Api.CreateColorFromRGB(255, 255, 0));
	worksheet.GetRange("E" + (i + 1)).SetValue(cell.GetAddress(false, false) + ": " + comments[i].GetText());
}
```
