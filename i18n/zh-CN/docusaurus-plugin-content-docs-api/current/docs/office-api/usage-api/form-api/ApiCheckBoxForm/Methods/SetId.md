# SetId

为当前表单指定唯一 ID。与 [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。

继承自 [ApiFormBase.SetId](../../ApiFormBase/Methods/SetId.md)。

## 语法

```javascript
expression.SetId(id);
```

`expression` - 表示 [ApiCheckBoxForm](../ApiCheckBoxForm.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | number |  | 将为当前表单指定的数字 ID。 |

## 返回值

boolean

## 示例

为文档中的复选框表单分配唯一 ID。

```javascript editor-forms
// Set a custom ID for a checkbox form to tell it apart from other forms in a document.

// Give a checkbox form an ID that is saved to the file, unlike the internal ID which can change after reopening.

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
