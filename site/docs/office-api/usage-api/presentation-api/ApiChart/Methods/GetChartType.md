# GetChartType

Returns a type of the chart object using the legacy chart type names. To get a chart type name that can be used to create a chart, use the GetType method.

## Syntax

```javascript
expression.GetChartType();
```

`expression` - A variable that represents an [ApiChart](../ApiChart.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[ChartTypeLegacy](../../Enumeration/ChartTypeLegacy.md)

## Example

Identify the type of a chart in a presentation.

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
