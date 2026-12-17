# MoveCursorToStart

将光标移动到当前文档内容的开头。例如，页眉、页脚、脚注、表格单元格或形状的内容。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiDocumentContent](../ApiDocumentContent.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中页眉内容的开头。

```javascript editor-docx
// The method works for any document content, such as a header, footer, footnote, table cell or shape content.

// Insert a label before the existing header text.

let doc = Api.GetDocument();
let section = doc.GetFinalSection();
let header = section.GetHeader("default", true);
header.GetElement(0).AddText("ONLYOFFICE Document Builder");
header.MoveCursorToStart();
doc.EnterText("Header: ");
```
