# GetRoleColor

返回指定角色的颜色。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.GetRoleColor(name);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 角色名称。 |

## 返回值

[ApiColor](../../ApiColor/ApiColor.md) \| null \| undefined

## 示例

在 PDF 中获取分配给角色的颜色。

```javascript editor-pdf
// Find out which color a role uses to highlight its fields in a PDF.

// Check the color value for a specific role in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer", {color: Api.RGB(198, 224, 179)});
let color = roles.GetRoleColor("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Role color: #" + color.GetHex());
```
