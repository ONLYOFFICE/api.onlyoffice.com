# SetRoleColor

Sets the color for the specified role.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.SetRoleColor(name, color);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The role name. |
| color | Required | [ApiColor](../../ApiColor/ApiColor.md) \| string |  | The role color. |

## Returns

boolean

## Example

Assign a color to a role in a PDF.

```javascript editor-pdf
// Apply a specific color to identify a role in a PDF.

// Change the role color to highlight the fields of this role in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.SetRoleColor("Customer", Api.RGB(198, 224, 179));

let textField = Api.CreateTextField([10, 10, 160, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("Customer field");
```
