# ContentControlCheckBoxProperties

内容控件复选框属性。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| Checked | boolean | 定义内容控件复选框是否被选中。 |
| CheckedSymbol | number \| string | 复选框被选中时使用的符号。可以指定为字符代码（例如 9746）或字符串（例如 "☒"）。如果指定为字符串，则仅使用其第一个字符。 |
| UncheckedSymbol | number \| string | 复选框未被选中时使用的符号。可以指定为字符代码（例如 9744）或字符串（例如 "☐"）。如果指定为字符串，则仅使用其第一个字符。 |

## 示例

```javascript
let controlCheckBoxPr = {
    "Checked" : false,
    "CheckedSymbol" : 9756,
    "UncheckedSymbol" : 9744
};
window.Asc.plugin.executeMethod ("AddContentControlCheckBox", [controlCheckBoxPr, {"Id" : 7, "Tag" : "{tag}", "Lock" : 0}]);
```
