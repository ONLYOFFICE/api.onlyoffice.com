# Remove

Removes a role with the specified name.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Remove(name, delegateRole);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The name of role to be removed. |
| delegateRole | Optional | string |  | The name of the role to which all fields bound to this role will be delegated. |

## Returns

boolean

## Example

Delete a role from a PDF.

```javascript editor-pdf
// The fields of the removed role can be passed to another role in a PDF.

// Remove a role, delegate its fields to another role and show the remaining roles in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Seller");

roles.Remove("Seller", "Customer");
textField.SetValue("Field role: " + textField.GetRole() + "; roles: " + roles.GetAllRoles().join(", "));
```
