# SetId

为当前表单指定唯一 ID。与 [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。

继承自 [ApiFormBase.SetId](../../ApiFormBase/Methods/SetId.md)。

## 语法

```javascript
expression.SetId(id);
```

`expression` - 表示 [ApiDateForm](../ApiDateForm.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | number |  | 将为当前表单指定的数字 ID。 |

## 返回值

boolean

## 示例

为文档中的日期表单分配唯一 ID。

```javascript editor-forms
// Set a custom ID for a date form to tell it apart from other forms in a document.

// Give a date form an ID that is saved to the file, unlike the internal ID which can change after reopening.

let doc = Api.GetDocument();
let dateForm = Api.CreateDateForm({"key": "Nowadays", "tip": "Enter current date", "required": true, "placeholder": "Your date here", "format": "mm.dd.yyyy", "lang": "en-US"});
let paragraph = doc.GetElement(0);
paragraph.AddElement(dateForm);
dateForm.SetId(1001);
let formId = dateForm.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Form ID: " + formId);
doc.Push(paragraph);
```
