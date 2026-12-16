# GetSelectionInfo

返回当前所选内容的描述：选中了什么以及它位于何处。

## 语法

```javascript
expression.GetSelectionInfo();
```

`expression` - 表示 [Api](../spreadsheet-api.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[SelectionInfo](../Enumeration/SelectionInfo.md)

## 示例

获取所选区域的描述，并记录其地址、大小和第一行。

```javascript
// The description says what is selected: a cell, a range, whole columns, a drawing, and where it is.

// Fill a range with values, select it and read the description of the selection.

window.Asc.plugin.callCommand(function() {
    let worksheet = Api.GetActiveSheet();
    worksheet.GetRange("B2:D5").SetValue([["Region", "Q1", "Q2"], ["North", 10, 12], ["South", 8, 9], ["West", 11, 7]]);
    worksheet.GetRange("B2:D5").Select();
}, false, true, function() {
    window.Asc.plugin.executeMethod("GetSelectionInfo", [], function(info) {
        if (info.type === "range")
            console.log(info.sheet + "!" + info.address + ": " + info.cols + " x " + info.rows + ", the first row is " + info.values[0].join(", "));
    });
});
```
