# MoveCursorToEnd

将光标移动到当前文档内容的末尾。例如，页眉、页脚、脚注、表格单元格或形状的内容。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiDocumentContent](../ApiDocumentContent.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中脚注内容的末尾。

```javascript editor-docx
// The cursor is placed after the last character of the footnote text.

// Append more text to the footnote at the cursor position.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Document Builder");
paragraph.MoveCursorToEnd();
let footnote = doc.AddFootnote();
footnote.GetElement(0).AddText("Footnote text.");
footnote.MoveCursorToEnd();
doc.EnterText(" More text added at the end of the footnote.");
```
