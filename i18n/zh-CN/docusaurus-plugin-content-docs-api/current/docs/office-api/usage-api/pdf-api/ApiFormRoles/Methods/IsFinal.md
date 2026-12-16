# IsFinal

检查表单是否为最终版本（表单准备已完成，可以按角色填写表单）。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.IsFinal();
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

在 PDF 中检查表单是否为最终版本。

```javascript editor-pdf
// The structure of a final form cannot be changed, only its fields can be filled in.

// Add and fill in a text field for a new role only if the form is not final yet in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
if (!roles.IsFinal()) {
    roles.Add("Customer");
    let textField = Api.CreateTextField([10, 10, 300, 32]);
    page.AddObject(textField);
    textField.SetRole("Customer");
    textField.SetValue("John Smith");
}
```
