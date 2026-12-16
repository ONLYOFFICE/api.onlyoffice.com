# Copy

将当前工作表复制到工作簿中的另一个位置。除非当前工作表处于隐藏状态，否则副本将成为活动工作表。副本以当前工作表的名称加括号中的下一个可用编号命名，例如 “Sheet1 (2)”。如果未指定 "before" 和 "after" 参数，副本将放置在当前工作表之后。

## 语法

```javascript
expression.Copy(before, after);
```

`expression` - 表示 [ApiWorksheet](../ApiWorksheet.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| before | 可选 | [ApiWorksheet](../../ApiWorksheet/ApiWorksheet.md) |  | 副本将放置在其前面的工作表。如果指定了 "after"，则不能指定 "before"。 |
| after | 可选 | [ApiWorksheet](../../ApiWorksheet/ApiWorksheet.md) |  | 副本将放置在其后面的工作表。如果指定了 "before"，则不能指定 "after"。 |

## 返回值

[ApiWorksheet](../../ApiWorksheet/ApiWorksheet.md) \| null

## 示例

在电子表格中将工作表及其数据和格式复制到另一个位置。

```javascript editor-xlsx
// How do I duplicate a sheet in a spreadsheet?

// Create a sheet for each month from a template sheet in a spreadsheet.

let template = Api.GetActiveSheet();
template.SetName("Template");
template.GetRange("A1").SetValue("Month");
template.GetRange("B1").SetValue("Revenue");
template.GetRange("A1:B1").SetBold(true);
let january = template.Copy();
january.SetName("January");
january.GetRange("A2").SetValue("January");
let february = template.Copy(undefined, january);
february.SetName("February");
february.GetRange("A2").SetValue("February");
let copyBefore = template.Copy(template);
copyBefore.GetRange("A2").SetValue("The copy before the template is named " + copyBefore.GetName());
```
