# Add

Adds a new form role.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Add(name, props);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The name of role being added. |
| props | Optional | [RoleProperties](../../Enumeration/RoleProperties.md) |  | The role properties. |

## Returns

boolean

## Example

Create a new user role for form access control in a PDF.

```javascript editor-pdf
// Add a role that can fill form fields in a PDF.

// Define role names and colors that control who fills form fields in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller", {color: Api.RGB(198, 224, 179)});

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Roles: " + roles.GetAllRoles().join(", "));
```
