# HaveRole

Checks if a role with the specified name exists.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.HaveRole(name);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The role name. |

## Returns

boolean

## Example

Check if a role exists in a PDF.

```javascript editor-pdf
// Verify whether a specific role is available in a PDF.

// Test for the presence of a role and display the result in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Customer: " + roles.HaveRole("Customer") + ", CEO: " + roles.HaveRole("CEO"));
```
