# SetRoleFilled

将指定角色标记为已填写或未填写，与以该角色提交表单的效果相同。将角色标记为未填写时，会清除填写该角色的用户信息。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.SetRoleFilled(name, isFilled, user);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 角色名称。 |
| isFilled | 可选 | boolean | true | 指定角色是否已填写。 |
| user | 可选 | [RoleUser](../../Enumeration/RoleUser.md) |  | 填写该角色的用户。仅在将角色标记为已填写时使用。 |

## 返回值

boolean

## 示例

在 PDF 中于字段填写完成后将角色标记为已填写。

```javascript editor-pdf
// Save the name, ID and email of the user who filled in the role in a PDF.

// Fill in the customer field, mark the Customer role as filled and show the result in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("John Smith");

roles.SetRoleFilled("Customer", true, {
    name: "John Smith",
    id: "uid-1",
    email: "john.smith@example.com"
});

let resultField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(resultField);
resultField.SetValue("Customer role is filled: " + roles.IsRoleFilled("Customer"));
```
