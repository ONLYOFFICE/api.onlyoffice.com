# MoveCursorToStart

将光标移动到当前表格单元格的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiTableCell](../ApiTableCell.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中表格单元格的开头。

```javascript editor-docx
// The cursor is placed before the existing text of the cell.

// Insert new text before the cell text.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
let cell = table.GetCell(1, 1);
cell.GetContent().GetElement(0).AddText("Existing text.");
cell.MoveCursorToStart();
doc.EnterText("New text. ");
```
