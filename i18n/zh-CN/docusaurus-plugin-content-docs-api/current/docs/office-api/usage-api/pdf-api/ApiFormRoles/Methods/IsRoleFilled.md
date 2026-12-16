# IsRoleFilled

检查指定角色是否已填写。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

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

在 PDF 中检查角色是否已填写。

```javascript editor-pdf
// Find out which roles have already submitted their part of the form in a PDF.

// Fill in and mark one of two roles as filled and show the state of both roles in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let customerField = Api.CreateTextField([10, 10, 300, 32]);
let sellerField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(customerField);
page.AddObject(sellerField);
customerField.SetRole("Customer");
sellerField.SetRole("Seller");

customerField.SetValue("John Smith");
roles.SetRoleFilled("Customer", true);

let resultField = Api.CreateTextField([10, 70, 400, 92]);
page.AddObject(resultField);
resultField.SetValue(["Customer", "Seller"].map(function(roleName) {
    return roleName + " is filled: " + roles.IsRoleFilled(roleName);
}).join("; "));
```
