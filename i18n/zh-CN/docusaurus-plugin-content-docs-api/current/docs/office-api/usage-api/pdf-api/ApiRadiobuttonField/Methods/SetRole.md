# SetRole

为当前字段设置角色。必须事先使用 [ApiFormRoles#Add](../../ApiFormRoles/Methods/Add.md) 方法将该角色添加到文档中。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

继承自 [ApiBaseField.SetRole](../../ApiBaseField/Methods/SetRole.md)。

## 语法

```javascript
expression.SetRole(role);
```

`expression` - 表示 [ApiRadiobuttonField](../ApiRadiobuttonField.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| role | 必需 | string |  | 将附加到当前字段的角色。 |

## 返回值

boolean

## 示例

在 PDF 中为表单字段分配角色，以控制由谁填写该字段。

```javascript editor-pdf
// Only the users of this role can fill in the field in a PDF.

// Restrict which participants are responsible for a given field in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Manager", {color: Api.RGB(255, 239, 191)});

let textField = Api.CreateTextField([10, 10, 160, 32]);
page.AddObject(textField);

textField.SetRole("Manager");
textField.SetValue("Field role: " + textField.GetRole());
```
