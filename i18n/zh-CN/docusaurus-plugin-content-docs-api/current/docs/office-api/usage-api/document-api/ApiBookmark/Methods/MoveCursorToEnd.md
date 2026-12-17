# MoveCursorToEnd

将光标移动到当前书签的末尾。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiBookmark](../ApiBookmark.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中书签的末尾。

```javascript editor-docx
// The cursor is placed at the end of the bookmarked text without selecting it.

// Insert a word where the bookmarked text ends.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("ONLYOFFICE")[0];
range.AddBookmark("Company");
let bookmark = doc.GetBookmark("Company");
bookmark.MoveCursorToEnd();
doc.EnterText(" Document");
```
