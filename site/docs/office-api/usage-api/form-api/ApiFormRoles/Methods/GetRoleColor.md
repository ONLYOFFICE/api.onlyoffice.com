# GetRoleColor

Returns the color of the specified role.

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

[ApiColor](../../../document-api/ApiColor/ApiColor.md) \| null \| undefined

## Example

Retrieve the color assigned to a role in a document.

```javascript editor-forms
// How do I find out what color a role uses in a document?

// Check the color value for a specific role in a document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
let color = roles.GetRoleColor("Customer");
let paragraph = doc.GetElement(0);
paragraph.AddText("Role color: #" + color.GetHex());
```
