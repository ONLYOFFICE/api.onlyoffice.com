# GetDataCaption

Returns the heading displayed for the Values field in the pivot table.

## Syntax

```javascript
expression.GetDataCaption();
```

`expression` - A variable that represents an [ApiPivotTable](../ApiPivotTable.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string

## Example

Read the heading for the Values field in a pivot table.

```javascript editor-xlsx
// A pivot table with two data fields shows their shared heading above the field names.

// Display the current heading in a cell below the report.

let worksheet = Api.GetActiveSheet();
let source = worksheet.GetRange('A1:C3');
source.SetValue([
    ['Region', 'Sales', 'Units'],
    ['East', 120, 4],
    ['West', 180, 6]
]);

let pivotTable = Api.InsertPivotNewWorksheet(source);
pivotTable.AddFields({ rows: 'Region' });
pivotTable.AddDataField('Sales');
pivotTable.AddDataField('Units');

let pivotWorksheet = Api.GetActiveSheet();
pivotWorksheet.GetRange('A10').SetValue('Values heading');
pivotWorksheet.GetRange('B10').SetValue(pivotTable.GetDataCaption());
```
