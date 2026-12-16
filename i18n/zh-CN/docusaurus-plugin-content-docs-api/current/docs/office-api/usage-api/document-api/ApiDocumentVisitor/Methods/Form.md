# Form

针对表单调用的钩子函数。遍历不会进入表单内部，也没有离开表单时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Form(form, start, end);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| form | 必需 | [ApiFormBase](../../ApiFormBase/ApiFormBase.md) |  | 表单。 |
| start | 可选 | number |  | 按选区遍历部分选中的内联表单时，为表单内部第一个选中元素的索引；遍历整个表单以及固定大小的表单时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的内联表单时，为表单内部最后一个选中元素的索引（包含该元素）；遍历整个表单以及固定大小的表单时为 undefined。 |

## 返回值

boolean

## 示例

使用文档访问者列出文档中表单的键和类型。

```javascript editor-docx
// The Form hook is called once for each form, and the traversal does not go inside forms.

// Add a text form and a check box form, then write their keys and types into a new paragraph.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
const nameForm = Api.CreateTextForm({"key": "Name", "tip": "Enter your name", "placeholder": "Your name"});
paragraph.AddElement(nameForm);
const agreementForm = Api.CreateCheckBoxForm({"key": "Agreement", "tip": "Accept the terms"});
paragraph.AddElement(agreementForm);

const forms = [];
const visitor = doc.GetDocumentVisitor();
visitor.Form = function (form) {
	forms.push(form.GetFormKey() + " (" + form.GetFormType() + ")");
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Forms: " + forms.join(", "));
doc.Push(result);
```
