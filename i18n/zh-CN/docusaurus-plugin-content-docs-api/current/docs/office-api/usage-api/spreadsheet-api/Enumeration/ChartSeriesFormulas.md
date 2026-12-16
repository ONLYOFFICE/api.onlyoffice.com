# ChartSeriesFormulas

图表系列的公式。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| categories | string | 包含类别名称的区域，例如 "=Sheet1!$B$1:$D$1"。对于散点图和气泡图以及没有类别的系列，为空字符串。 |
| index | number | 传递给 SetSeriaValues、SetSeriaXValues、SetSeriaName 和 RemoveSeria 方法的系列索引。 |
| name | string | 系列名称：对单元格的引用，例如 "=Sheet1!$A$2"，或等号后带引号的文本。如果系列没有名称，则为空字符串。 |
| values | string | 系列值：区域，例如 "=Sheet1!$B$2:$D$2"，或大括号中的数字列表。对于散点图和气泡图，为 Y 值。 |
| xValues | string | 散点图或气泡图的 X 值区域。对于其他图表，为空字符串。 |

## 示例

在电子表格中将图表系列扩展到新的数据列。

```javascript editor-xlsx
// How do I make a chart take in a column that was added after the chart in a spreadsheet?

// Read the series formulas, move their end to column E and set them back to the chart.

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
worksheet.GetRange("E1").SetValue(2017);
worksheet.GetRange("E2").SetValue(320);
worksheet.GetRange("E3").SetValue(300);
let formulas = chart.GetSeriesFormulas();
for (let i = 0; i < formulas.length; i++) {
	chart.SetSeriaValues(formulas[i].values.replace("$D$", "$E$"), formulas[i].index);
}
chart.SetCatFormula(formulas[0].categories.replace("$D$", "$E$"));
```
