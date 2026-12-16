# SetId

为当前表单指定唯一 ID。与 [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。

继承自 [ApiFormBase.SetId](../../ApiFormBase/Methods/SetId.md)。

## 语法

```javascript
expression.SetId(id);
```

`expression` - 表示 [ApiTextForm](../ApiTextForm.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | number |  | 将为当前表单指定的数字 ID。 |

## 返回值

boolean

## 示例

为文档中的文本表单分配唯一 ID。

```javascript editor-forms
// Set a custom ID for a text form to tell it apart from other forms in a document.

// Give a text form an ID that is saved to the file, unlike the internal ID which can change after reopening.

let doc = Api.GetDocument();
let textForm = Api.CreateTextForm({"key": "Personal information", "tip": "Enter your first name", "required": true, "placeholder": "First name", "comb": true, "maxCharacters": 10, "cellWidth": 3, "multiLine": false, "autoFit": false});
let paragraph = doc.GetElement(0);
paragraph.AddElement(textForm);
textForm.SetId(1001);
let formId = textForm.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Form ID: " + formId);
doc.Push(paragraph);
```
