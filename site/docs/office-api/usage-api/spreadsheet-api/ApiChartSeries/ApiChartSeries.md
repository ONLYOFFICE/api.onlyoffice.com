# ApiChartSeries

Class representing a chart series.

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [ChangeChartType](./Methods/ChangeChartType.md) | boolean | Tries to change the series type. |
| [GetChartType](./Methods/GetChartType.md) | [ChartTypeLegacy](../Enumeration/ChartTypeLegacy.md) | Returns a chart type of the current series using the legacy chart type names. To get a chart type name that can be passed to the ChangeChartType method, use the GetType method. |
| [GetClassType](./Methods/GetClassType.md) | "chartSeries" | Returns a type of the ApiChartSeries class. |
| [GetType](./Methods/GetType.md) | [ChartType](../Enumeration/ChartType.md) | Returns a chart type of the current series using the chart type names from the [ChartType](../Enumeration/ChartType.md) enumeration. |
