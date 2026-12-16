# GetAddress

返回范围地址。

## 语法

```javascript
expression.GetAddress(RowAbs, ColAbs, RefStyle, External, RelativeTo);
```

`expression` - 表示 [ApiRange](../ApiRange.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| RowAbs | 可选 | boolean | false | 定义行的链接是否为绝对引用。 |
| ColAbs | 可选 | boolean | false | 定义列的链接是否为绝对引用。 |
| RefStyle | 可选 | [ReferenceStyle](../../Enumeration/ReferenceStyle.md) | "xlA1" | 引用样式。 |
| External | 可选 | boolean | false | 定义范围是否在当前文件中。 |
| RelativeTo | 可选 | [ApiRange](../../ApiRange/ApiRange.md) |  | 当前范围相对于的范围。 |

## 返回值

string

## 示例

读取范围的单元格地址并在电子表格的另一个单元格中显示。

```javascript editor-xlsx
// How do I find out the address of a selected range in a spreadsheet?

// Copy a range address into a label cell to document its location on the sheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("A1").SetValue("1");
worksheet.GetRange("B1").SetValue("2");
let address = worksheet.GetRange("A1").GetAddress(true, true, "xlA1", false);
worksheet.GetRange("A3").SetValue("Address: ");
worksheet.GetRange("B3").SetValue(address);
```
