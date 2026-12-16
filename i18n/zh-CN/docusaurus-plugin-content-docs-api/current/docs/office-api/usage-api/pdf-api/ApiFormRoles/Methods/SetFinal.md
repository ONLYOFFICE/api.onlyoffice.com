# SetFinal

将表单标记为最终版本（表单准备已完成，可以按角色填写表单）或取消此标记。角色的填写状态不会改变。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.SetFinal(isFinal);
```

`expression` - 表示 [ApiFormRoles](../ApiFormRoles.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| isFinal | 可选 | boolean | true | 指定表单是否为最终版本。 |

## 返回值

boolean

## 示例

在 PDF 中将表单标记为最终版本以完成表单准备。

```javascript editor-pdf
// A final form can only be filled in, so mark it as final at the end of the script.

// Add a role with a filled text field and mark the form as final in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("John Smith");

roles.SetFinal(true);
```
