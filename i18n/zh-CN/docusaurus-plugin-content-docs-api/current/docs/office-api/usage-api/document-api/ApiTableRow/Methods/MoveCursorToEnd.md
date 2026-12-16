# MoveCursorToEnd

将光标移动到当前表格行的末尾。光标放置在该行最后一个单元格的末尾。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiTableRow](../ApiTableRow.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中表格行的末尾。

```javascript editor-docx
// The cursor is placed at the end of the last cell in the row.

// Enter text into the last cell of the second row.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
let row = table.GetRow(1);
row.MoveCursorToEnd();
doc.EnterText("Row 2, last cell");
```
