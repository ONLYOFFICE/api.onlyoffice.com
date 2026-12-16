# MoveDown

在填写顺序中将角色向下移动。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.MoveDown(name);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 角色名称。 |

## 返回值

boolean

## 示例

在 PDF 中将角色在填写顺序中下移。

```javascript editor-pdf
// Change the order of roles to place one later in the sequence in a PDF.

// Make a role the last one to fill and display the updated order in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

while (roles.MoveDown("Customer"));

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Fill order: " + roles.GetAllRoles().join(", "));
```
