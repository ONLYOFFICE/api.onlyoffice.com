# GetFieldsByRole

返回文档中具有指定角色名称的所有字段的列表。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.GetFieldsByRole(role);
```

`expression` - 表示 [ApiDocument](../ApiDocument.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| role | 必需 | string |  | 字段角色。 |

## 返回值

[ApiField](../../Enumeration/ApiField.md)[]

## 示例

在 PDF 中获取分配给指定角色的所有字段。

```javascript editor-pdf
// Filter form fields by their assigned role in a PDF.

// Separate employee and manager fields by querying each role independently in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Employee");
roles.Add("Manager");

let firstNameField = Api.CreateTextField([10, 10, 160, 30]);
let lastNameField = Api.CreateTextField([10, 40, 160, 60]);
let approvalField = Api.CreateTextField([10, 70, 160, 90]);
page.AddObject(firstNameField);
page.AddObject(lastNameField);
page.AddObject(approvalField);

firstNameField.SetFullName("Employee first name");
lastNameField.SetFullName("Employee last name");
approvalField.SetFullName("Manager approval");

firstNameField.SetRole("Employee");
lastNameField.SetRole("Employee");
approvalField.SetRole("Manager");

let employeeFields = doc.GetFieldsByRole("Employee");
employeeFields.forEach(function(field) {
    field.SetValue("Employee field");
});
approvalField.SetValue("Manager fields: " + doc.GetFieldsByRole("Manager").length);
```
