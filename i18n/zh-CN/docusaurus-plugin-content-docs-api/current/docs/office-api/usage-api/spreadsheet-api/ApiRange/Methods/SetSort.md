# SetSort

根据请求中指定的参数对给定范围内的单元格进行排序。

## 语法

```javascript
expression.SetSort(key1, sSortOrder1, key2, sSortOrder2, key3, sSortOrder3, sHeader, sOrientation);
```

`expression` - 表示 [ApiRange](../ApiRange.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| key1 | 必需 | [ApiRange](../../ApiRange/ApiRange.md) \| String |  | 第一排序字段。 |
| sSortOrder1 | 可选 | [SortOrder](../../Enumeration/SortOrder.md) | "xlAscending" | Key1 中指定值的排序顺序。 |
| key2 | 可选 | [ApiRange](../../ApiRange/ApiRange.md) \| String |  | 第二排序字段。 |
| sSortOrder2 | 可选 | [SortOrder](../../Enumeration/SortOrder.md) | "xlAscending" | Key2 中指定值的排序顺序。 |
| key3 | 可选 | [ApiRange](../../ApiRange/ApiRange.md) \| String |  | 第三排序字段。 |
| sSortOrder3 | 可选 | [SortOrder](../../Enumeration/SortOrder.md) | "xlAscending" | Key3 中指定值的排序顺序。 |
| sHeader | 可选 | [SortHeader](../../Enumeration/SortHeader.md) | "xlNo" | 指定第一行是否包含标题信息。 |
| sOrientation | 可选 | [SortOrientation](../../Enumeration/SortOrientation.md) | "xlSortColumns" | 指定是按列（默认）还是按行排序。 |

## 返回值

此方法不返回任何数据。

## 示例

在电子表格中按多列以升序或降序对数据范围排序。

```javascript editor-xlsx
// How do I reorder rows by the values in one or more columns in a spreadsheet?

// Organize table data by applying multi-column sort rules in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("A1").SetValue(2016);
worksheet.GetRange("A2").SetValue(2015);
worksheet.GetRange("A3").SetValue(2018);
worksheet.GetRange("A4").SetValue(2014);
worksheet.GetRange("A5").SetValue(2010);
worksheet.GetRange("B1").SetValue(150);
worksheet.GetRange("B2").SetValue(200);
worksheet.GetRange("B3").SetValue(260);
worksheet.GetRange("B4").SetValue(120);
worksheet.GetRange("B5").SetValue(100);
worksheet.GetRange("C1").SetValue("C");
worksheet.GetRange("C2").SetValue("B");
worksheet.GetRange("C3").SetValue("A");
worksheet.GetRange("C4").SetValue("G");
worksheet.GetRange("C5").SetValue("E");
worksheet.GetRange("A1:C5").SetSort("A1:A5", "xlAscending", "B1:B5", "xlDescending", "C1:C5", "xlAscending", "xlYes", "xlSortColumns");
```
