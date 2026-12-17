# GetSeriesFormulas

返回当前图表每个系列的名称、值、类别和 X 值的公式。

## 语法

```javascript
expression.GetSeriesFormulas();
```

`expression` - 表示 [ApiChart](../ApiChart.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ChartSeriesFormulas](../../Enumeration/ChartSeriesFormulas.md)[]

## 示例

获取电子表格中图表系列的公式。

```javascript editor-xlsx
// How do I find out which cells the series of a chart take their data from in a spreadsheet?

// Create a chart and write the index, name and values of each series into the cells next to the data.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B1").SetValue(2014);
worksheet.GetRange("C1").SetValue(2015);
worksheet.GetRange("D1").SetValue(2016);
worksheet.GetRange("A2").SetValue("Projected Revenue");
worksheet.GetRange("A3").SetValue("Estimated Costs");
worksheet.GetRange("B2").SetValue(200);
worksheet.GetRange("B3").SetValue(250);
worksheet.GetRange("C2").SetValue(240);
worksheet.GetRange("C3").SetValue(260);
worksheet.GetRange("D2").SetValue(280);
worksheet.GetRange("D3").SetValue(280);
let chart = worksheet.AddChart("'Sheet1'!$A$1:$D$3", true, "ColumnClustered", 2, 100 * 36000, 70 * 36000, 0, 2 * 36000, 5, 3 * 36000);
let formulas = chart.GetSeriesFormulas();
for (let i = 0; i < formulas.length; i++) {
	worksheet.GetRange("F" + (i + 2)).SetValue("Series " + formulas[i].index + ": name " + formulas[i].name + ", values " + formulas[i].values);
}
```
