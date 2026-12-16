# GetRange

返回当前批注所附加的单元格。

## 语法

```javascript
expression.GetRange();
```

`expression` - 表示 [ApiComment](../ApiComment.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ApiRange](../../ApiRange/ApiRange.md) \| null

## 示例

在电子表格中查找批注所附加的单元格。

```javascript editor-xlsx
// How do I get the cell of a comment in a spreadsheet?

// Highlight the commented cells and list their comments in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B2").SetValue("Revenue");
worksheet.GetRange("B2").AddComment("Check the figures.");
worksheet.GetRange("C4").AddComment("Updated monthly.");
let comments = worksheet.GetComments();
for (let i = 0; i < comments.length; i++) {
	let cell = comments[i].GetRange();
	cell.SetFillColor(Api.CreateColorFromRGB(255, 255, 0));
	worksheet.GetRange("E" + (i + 1)).SetValue(cell.GetAddress(false, false) + ": " + comments[i].GetText());
}
```
