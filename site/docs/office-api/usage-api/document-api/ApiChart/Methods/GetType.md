# GetType

Returns a type of the chart object using the chart type names from the [ChartType](../../Enumeration/ChartType.md) enumeration.

## Syntax

```javascript
expression.GetType();
```

`expression` - A variable that represents an [ApiChart](../ApiChart.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[ChartType](../../Enumeration/ChartType.md)

## Example

Read the chart type using the chart type name in a document.

```javascript editor-docx
// Useful for confirming a chart's type before applying type-specific formatting in a document.

// Confirm a chart's type at runtime by showing its name in the chart title in a document.

const doc = Api.GetDocument();
const firstParagraph = doc.GetElement(0);

const chart = Api.CreateChart('3DColumnClustered', [
	[200, 240, 280],
	[250, 260, 280]
], ['Projected Revenue', 'Estimated Costs'], [2014, 2015, 2016], 4051300, 2347595, 24);

const solidGrey = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const solidOrange = Api.CreateSolidFill(Api.RGB(255, 111, 61));
chart.SetSeriesFill(solidGrey, 0, false);
chart.SetSeriesFill(solidOrange, 1, false);
const chartType = chart.GetType();
chart.SetTitle('This chart is of the ' + chartType + ' type', 28);

firstParagraph.AddDrawing(chart);
```
