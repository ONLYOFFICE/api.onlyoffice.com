# SetRoleFilled

Marks the specified role as filled or not filled, the same way as submitting the form for this role does. When a role is marked as not filled, the information about the user who filled it is cleared.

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

Mark a form role as filled after its forms are filled in.

```javascript editor-forms
// Save the name, ID and email of the user who filled in the role.

// Fill in the customer form, mark the Customer role as filled and write the result into the document.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
let textForm = doc.InsertTextForm({
	key: "Name",
	role: "Customer",
	placeholder: "Enter your name"
});
textForm.SetText("John Smith");
roles.SetRoleFilled("Customer", true, {
	name: "John Smith",
	id: "uid-1",
	email: "john.smith@example.com"
});
let paragraph = Api.CreateParagraph();
paragraph.AddText("The Customer role is filled: " + roles.IsRoleFilled("Customer"));
doc.Push(paragraph);
```
