# GetDataCaption

返回数据透视表中值字段显示的标题。

## 语法

```javascript
expression.GetDataCaption();
```

`expression` - 表示 [ApiPivotTable](../ApiPivotTable.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

读取数据透视表中值字段的标题。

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
