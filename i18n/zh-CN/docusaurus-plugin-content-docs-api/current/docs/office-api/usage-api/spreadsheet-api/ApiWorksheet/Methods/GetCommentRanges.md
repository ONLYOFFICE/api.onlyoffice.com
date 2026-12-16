# GetCommentRanges

按 GetComments 方法的顺序返回当前工作表的批注所附加的单元格。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.GetCommentRanges();
```

`expression` - 表示 [ApiWorksheet](../ApiWorksheet.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ApiRange](../../ApiRange/ApiRange.md)[]

## 示例

获取电子表格中工作表上所有批注的单元格。

```javascript editor-xlsx
// How do I find all commented cells on a sheet in a spreadsheet?

// List the address and the text of each comment on a sheet in a spreadsheet.

let worksheet = Api.GetActiveSheet();
worksheet.GetRange("B2").SetValue("Revenue");
worksheet.GetRange("B2").AddComment("Check the figures.");
worksheet.GetRange("C4").AddComment("Updated monthly.");
let comments = worksheet.GetComments();
let ranges = worksheet.GetCommentRanges();
for (let i = 0; i < ranges.length; i++) {
	worksheet.GetRange("E" + (i + 1)).SetValue(ranges[i].GetAddress(false, false) + ": " + comments[i].GetText());
}
```
