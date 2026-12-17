# RoleProperties

The role properties.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| color | [ApiColor](../../document-api/ApiColor/ApiColor.md) \| string | The role color. |

## Example

Create properties and add a new role with the specified properties.

```javascript editor-forms
// Set the role color property for a form role.

// Add a "customer" role with the specified color.

let rolePr = {"color": Api.RGB(255, 239, 191)};
formRoles.Add("customer", rolePr);
```
