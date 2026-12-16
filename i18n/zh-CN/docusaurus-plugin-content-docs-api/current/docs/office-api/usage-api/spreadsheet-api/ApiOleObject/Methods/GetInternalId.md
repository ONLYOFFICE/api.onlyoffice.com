# GetInternalId

返回当前绘图对象的内部 ID。内部 ID 仅在当前编辑会话中有效：在电子表格打开期间保持不变，但不会保存到文件中，重新打开电子表格后可能会不同。

继承自 [ApiDrawing.GetInternalId](../../ApiDrawing/Methods/GetInternalId.md)。

## 语法

```javascript
expression.GetInternalId();
```

`expression` - 表示 [ApiOleObject](../ApiOleObject.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

获取电子表格中绘图对象的内部标识符。

```javascript editor-xlsx
// Identify a specific shape by the ID that the editor assigns to it in a spreadsheet.

// Display the internal ID of a shape, which stays valid only while the spreadsheet is open.

let worksheet = Api.GetActiveSheet();
let fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
let stroke = Api.CreateStroke(0, Api.CreateNoFill());
let drawing = worksheet.AddShape("flowChartOnlineStorage", 60 * 36000, 35 * 36000, fill, stroke, 0, 2 * 36000, 0, 3 * 36000);
drawing.SetSize(120 * 36000, 70 * 36000);
drawing.SetPosition(0, 2 * 36000, 1, 3 * 36000);
let internalId = drawing.GetInternalId();
worksheet.SetColumnWidth(0, 15);
worksheet.GetRange("A1").SetValue("Internal ID = " + internalId);
```
