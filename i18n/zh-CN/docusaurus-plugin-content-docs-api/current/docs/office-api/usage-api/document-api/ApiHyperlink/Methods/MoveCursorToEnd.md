# MoveCursorToEnd

将光标移动到当前超链接的末尾。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiHyperlink](../ApiHyperlink.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中超链接的末尾。

```javascript editor-docx
// Text entered at this position becomes part of the hyperlink.

// Complete the hyperlink text by adding words after it.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE");
let hyperlink = paragraph.AddHyperlink("https://api.onlyoffice.com", "ONLYOFFICE for developers");
hyperlink.MoveCursorToEnd();
doc.EnterText(" for developers");
```
