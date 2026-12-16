# MoveCursorToStart

将光标移动到当前内容控件的开头。光标放置在内容控件内部。要将其放置在内容控件之前或之后，请使用 MoveCursorOutside 方法。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiBlockLvlSdt](../ApiBlockLvlSdt.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中块级内容控件的开头。

```javascript editor-docx
// The cursor is placed inside the content control. Use the MoveCursorOutside method to place it before or after the control.

// Insert text at the beginning of the first paragraph in the content control.

let doc = Api.GetDocument();
let blockLvlSdt = Api.CreateBlockLvlSdt();
blockLvlSdt.GetContent().GetElement(0).AddText("Existing text in the content control.");
doc.AddElement(0, blockLvlSdt);
blockLvlSdt.MoveCursorToStart();
doc.EnterText("New text. ");
```
