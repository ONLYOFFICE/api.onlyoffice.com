# GetClassType

返回 ApiFormRoles 类的类型。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.GetClassType();
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

"formRoles"

## 示例

在 PDF 中识别表单角色集合的对象类型。

```javascript editor-pdf
// Useful for determining what kind of object this is in a PDF.

// Retrieve the classification name of the roles collection in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();

let textField = Api.CreateTextField([10, 10, 160, 32]);
page.AddObject(textField);
textField.SetValue(roles.GetClassType());
```
