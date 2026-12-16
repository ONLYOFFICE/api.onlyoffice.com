# RoleUser

The information about the user who filled in the role.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| email | string | The user email. |
| id | string | The user ID. |
| name | string | The user name. |

## Example

Create the information about the user who filled in a role.

```javascript editor-forms
// Pass it to the SetRoleFilled method to save the user in the form.

// Mark the Customer role as filled by the specified user.

let user = {name: "John Smith", id: "uid-1", email: "john.smith@example.com"};
formRoles.SetRoleFilled("Customer", true, user);
```
