# MoveCursorToStart

将光标移动到当前文本块的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiRun](../ApiRun.md) 类（文本块）的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中文本块的开头。

```javascript editor-docx
// The cursor is placed before the first character of the run, even if the run is in the middle of a paragraph.

// Insert text at the beginning of the bold run.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("Regular text. ");
let run = Api.CreateRun();
run.SetBold(true);
run.AddText("Bold text.");
paragraph.AddElement(run);
paragraph.AddText(" Regular text again.");
run.MoveCursorToStart();
doc.EnterText("Start of the run. ");
```
