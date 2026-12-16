# ApiChartSeries

表示图表系列的类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [ChangeChartType](./Methods/ChangeChartType.md) | boolean | 尝试更改系列类型。 |
| [GetChartType](./Methods/GetChartType.md) | [ChartTypeLegacy](../Enumeration/ChartTypeLegacy.md) | 使用旧版图表类型名称返回当前系列的图表类型。若要获取可传递给 ChangeChartType 方法的图表类型名称，请使用 GetType 方法。 |
| [GetClassType](./Methods/GetClassType.md) | "chartSeries" | 返回 ApiChartSeries 类的类型。 |
| [GetType](./Methods/GetType.md) | [ChartType](../Enumeration/ChartType.md) | 使用 [ChartType](../Enumeration/ChartType.md) 枚举中的图表类型名称返回当前系列的图表类型。 |
