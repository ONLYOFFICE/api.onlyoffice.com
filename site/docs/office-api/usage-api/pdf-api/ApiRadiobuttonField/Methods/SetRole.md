# SetRole

Sets the role to the current field. The role must be added to the document beforehand with the [ApiFormRoles#Add](../../ApiFormRoles/Methods/Add.md) method.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

Inherited from [ApiBaseField.SetRole](../../ApiBaseField/Methods/SetRole.md).

## Syntax

```javascript
expression.SetRole(role);
```

`expression` - A variable that represents an [ApiRadiobuttonField](../ApiRadiobuttonField.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| role | Required | string |  | The role which will be attached to the current field. |

## Returns

boolean

## Example

Assign a role to a form field to control who fills it in a PDF.

```javascript editor-pdf
// Only the users of this role can fill in the field in a PDF.

// Restrict which participants are responsible for a given field in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Manager", {color: Api.RGB(255, 239, 191)});

let textField = Api.CreateTextField([10, 10, 160, 32]);
page.AddObject(textField);

textField.SetRole("Manager");
textField.SetValue("Field role: " + textField.GetRole());
```
