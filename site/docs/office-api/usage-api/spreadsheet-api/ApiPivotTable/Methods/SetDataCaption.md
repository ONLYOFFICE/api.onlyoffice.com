# SetDataCaption

Sets the heading displayed for the Values field in the pivot table.

## Syntax

```javascript
expression.SetDataCaption(caption);
```

`expression` - A variable that represents an [ApiPivotTable](../ApiPivotTable.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| caption | Required | string |  | The heading for the Values field. An empty string restores the default heading. |

## Returns

This method doesn't return any data.

## Example

Rename the Values field heading in a pivot table.

```javascript editor-xlsx
// Sales and Units share a heading when both are added as data fields.

// Use Measures as the heading above the two totals.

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

pivotTable.SetDataCaption('Measures');
```
