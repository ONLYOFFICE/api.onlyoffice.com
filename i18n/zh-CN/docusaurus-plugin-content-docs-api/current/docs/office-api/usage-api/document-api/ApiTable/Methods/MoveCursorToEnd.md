# MoveCursorToEnd

将光标移动到当前表格的末尾。光标放置在最后一个单元格的末尾。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiTable](../ApiTable.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中表格的末尾。

```javascript editor-docx
// The cursor is placed at the end of the last cell.

// Enter text into the last cell of the table.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
table.MoveCursorToEnd();
doc.EnterText("Last cell");
```
