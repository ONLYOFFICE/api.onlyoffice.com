# MoveCursorToStart

将光标移动到当前书签的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiBookmark](../ApiBookmark.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中书签的开头。

```javascript editor-docx
// The cursor is placed at the start of the bookmarked text without selecting it.

// Insert a word where the bookmarked text starts.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("Builder")[0];
range.AddBookmark("Product");
let bookmark = doc.GetBookmark("Product");
bookmark.MoveCursorToStart();
doc.EnterText("Document ");
```
