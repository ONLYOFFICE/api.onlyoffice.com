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

读取并显示文档中嵌入图表的图表类型。

```javascript editor-docx
// How do I find out which chart type is used for a chart in a document?

// Confirm a chart's category at runtime by showing its type in the chart title in a document.

const doc = Api.GetDocument();
const firstParagraph = doc.GetElement(0);

const chart = Api.CreateChart('bar3D', [
	[200, 240, 280],
	[250, 260, 280]
], ['Projected Revenue', 'Estimated Costs'], [2014, 2015, 2016], 4051300, 2347595, 24);

const solidGrey = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const solidOrange = Api.CreateSolidFill(Api.RGB(255, 111, 61));
chart.SetSeriesFill(solidGrey, 0, false);
chart.SetSeriesFill(solidOrange, 1, false);
const chartType = chart.GetChartType();
chart.SetTitle('This chart is of the ' + chartType + ' type', 28);

firstParagraph.AddDrawing(chart);
```
