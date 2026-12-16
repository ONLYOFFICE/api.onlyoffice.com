# GetCount

返回表单角色的数量。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.GetCount();
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

number

## 示例

在 PDF 中统计为表单设置的用户角色数量。

```javascript editor-pdf
// Find out how many roles exist in a PDF.

// Check the total number of roles that have been created in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let textField = Api.CreateTextField([10, 10, 160, 32]);
page.AddObject(textField);
textField.SetValue("Number of roles: " + roles.GetCount());
```
