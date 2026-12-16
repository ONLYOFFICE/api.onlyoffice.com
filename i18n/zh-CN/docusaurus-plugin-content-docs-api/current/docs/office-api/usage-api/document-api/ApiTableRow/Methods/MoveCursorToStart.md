# MoveCursorToStart

将光标移动到当前表格行的开头。光标放置在该行第一个单元格的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiTableRow](../ApiTableRow.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中表格行的开头。

```javascript editor-docx
// The cursor is placed at the start of the first cell in the row.

// Enter text into the first cell of the second row.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
let row = table.GetRow(1);
row.MoveCursorToStart();
doc.EnterText("Row 2, first cell");
```
