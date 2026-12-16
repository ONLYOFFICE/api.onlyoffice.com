# SetId

为当前表单指定唯一 ID。与 [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) 方法返回的内部 ID 不同，此 ID 会保存到文件中。

继承自 [ApiFormBase.SetId](../../ApiFormBase/Methods/SetId.md)。

## 语法

```javascript
expression.SetId(id);
```

`expression` - 表示 [ApiComplexForm](../ApiComplexForm.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | number |  | 将为当前表单指定的数字 ID。 |

## 返回值

boolean

## 示例

为文档中的复合表单分配唯一 ID。

```javascript editor-forms
// Set a custom ID for a complex form to tell it apart from other forms in a document.

// Give a complex form an ID that is saved to the file, unlike the internal ID which can change after reopening.

let doc = Api.GetDocument();
let complexForm = Api.CreateComplexForm({"key": "Complex", "tip": "Insert here other forms"});
let paragraph = doc.GetElement(0);
paragraph.AddElement(complexForm);
complexForm.SetId(1001);
let formId = complexForm.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Form ID: " + formId);
doc.Push(paragraph);
```
