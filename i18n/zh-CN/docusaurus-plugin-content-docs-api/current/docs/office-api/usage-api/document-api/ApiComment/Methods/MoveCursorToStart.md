# MoveCursorToStart

将光标移动到当前批注所附加文本的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiComment](../ApiComment.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中批注文本的开头。

```javascript editor-docx
// The cursor is placed where the text the comment is attached to begins.

// Insert a word where the commented text starts.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("Builder")[0];
let comment = range.AddComment("Check this word.", "John Smith");
comment.MoveCursorToStart();
doc.EnterText("Document ");
```
