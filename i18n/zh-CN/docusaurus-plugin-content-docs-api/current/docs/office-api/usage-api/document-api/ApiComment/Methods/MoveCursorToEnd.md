# MoveCursorToEnd

将光标移动到当前批注所附加文本的末尾。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiComment](../ApiComment.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中批注文本的末尾。

```javascript editor-docx
// The cursor is placed where the text the comment is attached to ends.

// Insert a word where the commented text ends.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("ONLYOFFICE")[0];
let comment = range.AddComment("Check this word.", "John Smith");
comment.MoveCursorToEnd();
doc.EnterText(" Document");
```
