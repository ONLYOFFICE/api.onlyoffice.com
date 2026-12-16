# Remove

移除具有指定名称的角色。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Remove(name, delegateRole);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 要移除的角色名称。 |
| delegateRole | 可选 | string |  | 将绑定到该角色的所有字段委派到的角色名称。 |

## 返回值

boolean

## 示例

从 PDF 中删除角色。

```javascript editor-pdf
// The fields of the removed role can be passed to another role in a PDF.

// Remove a role, delegate its fields to another role and show the remaining roles in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Seller");

roles.Remove("Seller", "Customer");
textField.SetValue("Field role: " + textField.GetRole() + "; roles: " + roles.GetAllRoles().join(", "));
```
