# SetRoleFilled

Marks the specified role as filled or not filled, the same way as submitting the form for this role does. When a role is marked as not filled, the information about the user who filled it is cleared.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.SetRoleFilled(name, isFilled, user);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The role name. |
| isFilled | Optional | boolean | true | Specifies whether the role is filled. |
| user | Optional | [RoleUser](../../Enumeration/RoleUser.md) |  | The user who filled in the role. It is used only when the role is marked as filled. |

## Returns

boolean

## Example

Mark a role as filled after its fields are filled in a PDF.

```javascript editor-pdf
// Save the name, ID and email of the user who filled in the role in a PDF.

// Fill in the customer field, mark the Customer role as filled and show the result in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("John Smith");

roles.SetRoleFilled("Customer", true, {
    name: "John Smith",
    id: "uid-1",
    email: "john.smith@example.com"
});

let resultField = Api.CreateTextField([10, 40, 300, 62]);
page.AddObject(resultField);
resultField.SetValue("Customer role is filled: " + roles.IsRoleFilled("Customer"));
```
