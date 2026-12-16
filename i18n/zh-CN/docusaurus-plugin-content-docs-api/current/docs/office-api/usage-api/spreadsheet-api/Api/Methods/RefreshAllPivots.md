# RefreshAllPivots

刷新所有数据透视表。

## 语法

```javascript
expression.RefreshAllPivots();
```

`expression` - 表示 [Api](../Api.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

此方法不返回任何数据。

## 示例

刷新所有数据透视表以反映电子表格中的最新源数据。

```javascript editor-xlsx
// How do I update every pivot table at once when the underlying data changes in a spreadsheet?

// Synchronize all summary views with the most recent data in a spreadsheet.

let worksheet = Api.GetActiveSheet();

worksheet.GetRange('B1').SetValue('Region');
worksheet.GetRange('C1').SetValue('Price');
worksheet.GetRange('B2').SetValue('East');
worksheet.GetRange('B3').SetValue('West');
worksheet.GetRange('C2').SetValue(42.5);
worksheet.GetRange('C3').SetValue(35.2);

let dataRef = Api.GetRange("'Sheet1'!$B$1:$C$3");
let pivotTable = Api.InsertPivotNewWorksheet(dataRef);

Api.GetPivotByName(pivotTable.GetName()).AddFields({
    rows: 'Region',
});

Api.GetPivotByName(pivotTable.GetName()).AddDataField('Price');
worksheet.GetRange('C2').SetValue(100);
Api.RefreshAllPivots();
```
