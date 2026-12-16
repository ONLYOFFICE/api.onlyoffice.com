# GetAllRoles

列出所有可用角色。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.GetAllRoles();
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string[]

## 示例

在 PDF 中查看为表单定义的所有用户角色。

```javascript editor-pdf
// Get every role that can fill form fields in a PDF.

// List all the role names in their filling order in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue(roles.GetAllRoles().map(function(role, index) {
    return (index + 1) + ": " + role;
}).join(", "));
```
