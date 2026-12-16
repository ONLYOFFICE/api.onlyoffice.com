# GetId

返回当前批注 ID。

如果批注没有 ID，则返回 null。

## 语法

```javascript
expression.GetId();
```

`expression` - 表示 [ApiComment](../ApiComment.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string \| null \| undefined

## 示例

读取文档中批注的唯一标识符。

```javascript editor-docx
// How do I get the ID assigned to a comment in a document?

// Use a comment's ID to look it up again and access its properties.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("This is just a sample text");
Api.AddComment(paragraph, "comment", "John Smith");
let comments = doc.GetAllComments();
let comment = doc.GetCommentById(comments[0].GetId());
let authorName = comment.GetAuthorName();
paragraph = Api.CreateParagraph();
paragraph.AddText("Comment author name: " + authorName);
doc.Push(paragraph);
```
