# CanFillRole

检查指定角色当前是否可以填写：该角色尚未填写，且填写顺序中位于其之前的所有角色均已填写。

## 语法

```javascript
expression.CanFillRole(name);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 角色名称。 |

## 返回值

boolean

## 示例

检查表单角色当前是否可以填写。

```javascript editor-forms
// A role can be filled only after all the roles that precede it in the filling order are filled.

// Add a text form for each of two roles, check the Seller role before and after the Customer role is filled and write the result into the document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");
roles.GetAllRoles().forEach(roleName => {
    if (roleName !== "Customer" && roleName !== "Seller") {
        roles.SetRoleFilled(roleName, true);
    }
});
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
let resultParagraph = Api.CreateParagraph();
resultParagraph.AddText("Seller can fill before Customer: " + roles.CanFillRole("Seller"));
resultParagraph.AddLineBreak();
customerForm.SetText("John Smith");
roles.SetRoleFilled("Customer", true);
resultParagraph.AddText("Seller can fill after Customer: " + roles.CanFillRole("Seller"));
doc.Push(resultParagraph);
```
