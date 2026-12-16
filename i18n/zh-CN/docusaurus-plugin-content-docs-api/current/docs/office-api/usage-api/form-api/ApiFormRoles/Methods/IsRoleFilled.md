# IsRoleFilled

检查指定角色是否已填写。

## 语法

```javascript
expression.IsRoleFilled(name);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 角色名称。 |

## 返回值

boolean

## 示例

检查表单角色是否已填写。

```javascript editor-forms
// Find out which roles have already submitted their part of the form.

// Add a text form for each of two roles, fill in and mark one role as filled and write the state of both roles into the document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");
let customerForm = Api.CreateTextForm({
	key: "CustomerName",
	role: "Customer",
	placeholder: "Customer name"
});
let sellerForm = Api.CreateTextForm({
	key: "SellerName",
	role: "Seller",
	placeholder: "Seller name"
});
let paragraph = doc.GetElement(0);
paragraph.AddElement(customerForm);
paragraph.AddText(" ");
paragraph.AddElement(sellerForm);
customerForm.SetText("John Smith");
roles.SetRoleFilled("Customer", true);
let resultParagraph = Api.CreateParagraph();
["Customer", "Seller"].forEach(roleName => {
    resultParagraph.AddText(roleName + " role is filled: " + roles.IsRoleFilled(roleName));
    resultParagraph.AddLineBreak();
});
doc.Push(resultParagraph);
```
