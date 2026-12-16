# SetSortMethod

设置排序方法。该值存储在排序设置中，但排序时尚未应用。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.SetSortMethod(sortMethod);
```

`expression` - 表示 [ApiSort](../ApiSort.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| sortMethod | 必需 | [XlSortMethod](../../Enumeration/XlSortMethod.md) |  | 排序方法。 |

## 返回值

此方法不返回任何数据。

## 示例

选择电子表格中对表格排序时中文字符的排列方式。

```javascript editor-xlsx
// How do I store the stroke-count sort method for Chinese text in the sort settings of a table?

// Set the sort method of a table to stroke count and display the stored value in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("A1").SetValue("Product");
worksheet.GetRange("A2").SetValue("Apples");
worksheet.GetRange("A3").SetValue("Oranges");
let table = worksheet.AddListObject("xlSrcRange", "A1:A3");

let sort = table.GetSort();
sort.SetSortMethod("xlStroke");

worksheet.GetRange("C1").SetValue("Sort method:");
worksheet.GetRange("D1").SetValue(sort.GetSortMethod());
```
