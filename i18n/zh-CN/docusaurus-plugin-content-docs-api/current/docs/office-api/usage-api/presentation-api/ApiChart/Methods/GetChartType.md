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

识别演示文稿中图表的类型。

```javascript editor-pptx
// How do I find out what type of chart I have in a presentation?

// Determine the chart type and display it as the title in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);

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

slide.RemoveAllObjects();
slide.AddObject(chart);
```
