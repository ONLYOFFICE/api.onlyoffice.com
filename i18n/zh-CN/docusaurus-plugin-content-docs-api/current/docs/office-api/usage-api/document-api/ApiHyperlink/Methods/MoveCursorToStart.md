# MoveCursorToStart

将光标移动到当前超链接的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiHyperlink](../ApiHyperlink.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中超链接的开头。

```javascript editor-docx
// Text entered at this position becomes part of the hyperlink.

// Complete the hyperlink text by adding a word before it.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("website");
let hyperlink = paragraph.AddHyperlink("https://www.onlyoffice.com", "ONLYOFFICE website");
hyperlink.MoveCursorToStart();
doc.EnterText("ONLYOFFICE ");
```
