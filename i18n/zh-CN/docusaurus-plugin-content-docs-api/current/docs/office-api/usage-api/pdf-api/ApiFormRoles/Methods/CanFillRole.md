# CanFillRole

检查指定角色当前是否可以填写：该角色尚未填写，且填写顺序中位于其之前的所有角色均已填写。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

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

在 PDF 中检查角色当前是否可以填写。

```javascript editor-pdf
// A role can be filled only after all the roles that precede it in the filling order are filled.

// Check the Seller role before and after the Customer role is filled and show the result in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");
roles.GetAllRoles().forEach(function(roleName) {
    if (roleName !== "Customer" && roleName !== "Seller") {
        roles.SetRoleFilled(roleName, true);
    }
});

let customerField = Api.CreateTextField([10, 10, 300, 32]);
let sellerField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(customerField);
page.AddObject(sellerField);
customerField.SetRole("Customer");
sellerField.SetRole("Seller");

let canFillBefore = roles.CanFillRole("Seller");
customerField.SetValue("John Smith");
roles.SetRoleFilled("Customer", true);
let canFillAfter = roles.CanFillRole("Seller");

let resultField = Api.CreateTextField([10, 70, 400, 92]);
page.AddObject(resultField);
resultField.SetValue("Seller can fill before Customer: " + canFillBefore + "; after: " + canFillAfter);
```
