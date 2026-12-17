# SetDataCaption

设置数据透视表中值字段显示的标题。

## 语法

```javascript
expression.SetDataCaption(caption);
```

`expression` - 表示 [ApiPivotTable](../ApiPivotTable.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| caption | 必需 | string |  | 值字段的标题。传入空字符串可恢复默认标题。 |

## 返回值

此方法不返回任何数据。

## 示例

重命名数据透视表中值字段的标题。

```javascript editor-xlsx
// Sales and Units share a heading when both are added as data fields.

// Use Measures as the heading above the two totals.

let worksheet = Api.GetActiveSheet();
let source = worksheet.GetRange('A1:C3');
source.SetValue([
    ['Region', 'Sales', 'Units'],
    ['East', 120, 4],
    ['West', 180, 6]
]);

let pivotTable = Api.InsertPivotNewWorksheet(source);
pivotTable.AddFields({ rows: 'Region' });
pivotTable.AddDataField('Sales');
pivotTable.AddDataField('Units');

pivotTable.SetDataCaption('Measures');
```
