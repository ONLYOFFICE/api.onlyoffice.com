# SetRoleColor

设置指定角色的颜色。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.SetRoleColor(name, color);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 角色名称。 |
| color | 必需 | [ApiColor](../../ApiColor/ApiColor.md) \| string |  | 角色颜色。 |

## 返回值

boolean

## 示例

在 PDF 中为角色分配颜色。

```javascript editor-pdf
// Apply a specific color to identify a role in a PDF.

// Change the role color to highlight the fields of this role in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.SetRoleColor("Customer", Api.RGB(198, 224, 179));

let textField = Api.CreateTextField([10, 10, 160, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("Customer field");
```
