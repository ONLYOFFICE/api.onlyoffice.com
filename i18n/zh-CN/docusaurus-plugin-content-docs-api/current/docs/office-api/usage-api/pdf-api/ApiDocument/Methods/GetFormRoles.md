# GetFormRoles

返回表单角色集合。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.GetFormRoles();
```

`expression` - 表示 [ApiDocument](../ApiDocument.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ApiFormRoles](../../ApiFormRoles/ApiFormRoles.md)

## 示例

在 PDF 中获取表单角色集合。

```javascript editor-pdf
// Use the collection to manage the roles that fill form fields in a PDF.

// Add roles to the collection and list their names in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Roles: " + roles.GetAllRoles().join(", "));
```
