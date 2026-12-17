# MoveCursorToEnd

将光标移动到当前表单的末尾。光标放置在表单内部。要将其放置在表单之前或之后，请使用 MoveCursorOutside 方法。

继承自 [ApiFormBase.MoveCursorToEnd](../../ApiFormBase/Methods/MoveCursorToEnd.md)。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiCheckBoxForm](../ApiCheckBoxForm.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中复选框表单的末尾。

```javascript editor-docx
// The cursor is placed inside the checkbox form. Use the MoveCursorOutside method to place it before or after the form.

// Place the cursor after the checkbox symbol.

let doc = Api.GetDocument();
let checkBoxForm = Api.CreateCheckBoxForm({"key": "Marital status", "tip": "Specify your marital status", "placeholder": "Marital status", "radio": false});
let paragraph = doc.GetElement(0);
paragraph.AddElement(checkBoxForm);
paragraph.AddText(" Married");
checkBoxForm.SetChecked(true);
checkBoxForm.MoveCursorToEnd();
```
