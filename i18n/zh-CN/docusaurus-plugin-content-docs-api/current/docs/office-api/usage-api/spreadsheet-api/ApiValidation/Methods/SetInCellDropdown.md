# SetInCellDropdown

设置数据验证是否显示包含可接受值的下拉列表。

## 语法

```javascript
expression.SetInCellDropdown(InCellDropdown);
```

`expression` - 表示 [ApiValidation](../ApiValidation.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| InCellDropdown | 必需 | boolean |  | 指定是否显示下拉列表。 |

## 返回值

此方法不返回任何数据。

## 示例

启用或禁用让用户从允许值中选取的下拉箭头。

```javascript editor-xlsx
// How do I hide the selectable list of a cell that has a list-based validation rule in a spreadsheet?

// Let users type a valid value without a clickable menu of options in a spreadsheet.

let worksheet = Api.GetActiveSheet();
let range = worksheet.GetRange("A1");
let validation = range.GetValidation();
validation.Add("xlValidateList", null, null, "Apple,Banana,Cherry");
validation.SetInCellDropdown(false);
worksheet.GetRange("B1").SetValue("Dropdown is disabled for A1");
```
