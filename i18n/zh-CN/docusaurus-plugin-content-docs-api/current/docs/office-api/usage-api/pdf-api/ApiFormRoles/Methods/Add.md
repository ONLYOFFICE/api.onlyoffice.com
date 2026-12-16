# Add

添加新的表单角色。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Add(name, props);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 要添加的角色名称。 |
| props | 可选 | [RoleProperties](../../Enumeration/RoleProperties.md) |  | 角色属性。 |

## 返回值

boolean

## 示例

在 PDF 中创建用于控制表单访问权限的新用户角色。

```javascript editor-pdf
// Add a role that can fill form fields in a PDF.

// Define role names and colors that control who fills form fields in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller", {color: Api.RGB(198, 224, 179)});

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Roles: " + roles.GetAllRoles().join(", "));
```
