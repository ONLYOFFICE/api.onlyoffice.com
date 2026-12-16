# GetRole

返回当前字段的角色。如果字段未显式附加到任何角色，则返回默认角色名称。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

继承自 [ApiBaseField.GetRole](../../ApiBaseField/Methods/GetRole.md)。

## 语法

```javascript
expression.GetRole();
```

`expression` - 表示 [ApiRadiobuttonField](../ApiRadiobuttonField.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

在 PDF 中获取表单字段的角色。

```javascript editor-pdf
// Fields that are not attached to any role belong to the default role in a PDF.

// Display the role of a field before and after assigning it in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);

let defaultRole = textField.GetRole();
textField.SetRole("Customer");
textField.SetValue("Role: " + defaultRole + " -> " + textField.GetRole());
```
