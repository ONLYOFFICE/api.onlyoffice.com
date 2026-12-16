# SetAlignMarginsHeaderFooter

Sets whether the header and footer margins are aligned with the page margins.

## Syntax

```javascript
expression.SetAlignMarginsHeaderFooter(bAlign);
```

`expression` - A variable that represents an [ApiPageSetup](../ApiPageSetup.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| bAlign | Required | boolean |  | Specifies whether the header and footer are aligned with the page margins. |

## Returns

boolean

## Example

Stop aligning the header and footer with the page margins for printing in a spreadsheet.

```javascript editor-xlsx
// How do I stop the header and footer from lining up with the left and right page margins in a spreadsheet?

// Let the header and footer use the page edges instead of the page margins in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let pageSetup = worksheet.GetPageSetup();
pageSetup.SetAlignMarginsHeaderFooter(false);
```
