# IsFinal

检查表单是否为最终版本（表单准备已完成，可以按角色填写表单）。

## 语法

```javascript
expression.IsFinal();
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

检查表单是否为最终版本。

```javascript editor-forms
// The structure of a final form cannot be changed, only its forms can be filled in.

// Add and fill in a text form for a new role only if the form is not final yet.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
if (!roles.IsFinal()) {
    roles.Add("Customer");
    let textForm = Api.CreateTextForm({
        key: "Name",
        role: "Customer",
        placeholder: "Enter your name"
    });
    let paragraph = doc.GetElement(0);
    paragraph.AddElement(textForm);
    textForm.SetText("John Smith");
}
```
