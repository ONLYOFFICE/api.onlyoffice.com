# GetChartType

使用旧版图表类型名称返回图表对象的类型。若要获取可用于创建图表的图表类型名称，请使用 GetType 方法。

## 语法

```javascript
expression.GetChartType();
```

`expression` - 表示 [ApiChart](../ApiChart.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ChartTypeLegacy](../../Enumeration/ChartTypeLegacy.md)

## 示例

读取现有图表的图表类型并在电子表格的标题中显示。

```javascript editor-xlsx
// How do I find out what kind of chart has been inserted on a sheet in a spreadsheet?

// Confirm the chart variety programmatically to use its name as a label in a spreadsheet.

const worksheet = Api.GetActiveSheet();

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
const chart = worksheet.AddChart("'Sheet1'!$A$1:$D$3", true, "3DColumnClustered", 2, 100 * 36000, 70 * 36000, 0, 2 * 36000, 5, 3 * 36000);

chart.SetTitle('This is the ' + chart.GetChartType() + ' chart', 30);
```
