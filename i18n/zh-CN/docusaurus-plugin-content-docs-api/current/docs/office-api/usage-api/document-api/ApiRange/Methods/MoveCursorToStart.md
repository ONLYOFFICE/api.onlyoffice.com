# MoveCursorToStart

将光标移动到当前范围的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiRange](../ApiRange.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中文本范围的开头。

```javascript editor-docx
// The selection is removed and the cursor is placed before the first character of the range.

// Insert a word right before the found range.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("ONLYOFFICE Builder");
let range = doc.Search("Builder")[0];
range.MoveCursorToStart();
doc.EnterText("Document ");
```
