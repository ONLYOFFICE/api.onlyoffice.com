# GetRoleColor

Returns the color of the specified role.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.GetRoleColor(name);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The role name. |

## Returns

[ApiColor](../../ApiColor/ApiColor.md) \| null \| undefined

## Example

Retrieve the color assigned to a role in a PDF.

```javascript editor-pdf
// Find out which color a role uses to highlight its fields in a PDF.

// Check the color value for a specific role in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer", {color: Api.RGB(198, 224, 179)});
let color = roles.GetRoleColor("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Role color: #" + color.GetHex());
```
