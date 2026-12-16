# GetId

返回当前表单的唯一 ID。与 [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。

继承自 [ApiFormBase.GetId](../../ApiFormBase/Methods/GetId.md)。

## 语法

```javascript
expression.GetId();
```

`expression` - 表示 [ApiCheckBoxForm](../ApiCheckBoxForm.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

number

## 示例

读取文档中分配给复选框表单的 ID。

```javascript editor-forms
// Check the ID that was set for a checkbox form with the SetId method in a document.

// Display the checkbox form ID that is saved to the file and stays the same after the document is reopened.

let doc = Api.GetDocument();
let checkBoxForm = Api.CreateCheckBoxForm({"key": "Marital status", "tip": "Specify your marital status", "required": true, "placeholder": "Marital status", "radio": true});
let paragraph = doc.GetElement(0);
paragraph.AddElement(checkBoxForm);
paragraph.AddText(" Married");
checkBoxForm.SetId(1001);
let formId = checkBoxForm.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Form ID: " + formId);
doc.Push(paragraph);
```
