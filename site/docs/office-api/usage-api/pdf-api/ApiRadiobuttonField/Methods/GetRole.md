# GetRole

Returns the role of the current field. If the field isn't attached to any role explicitly, the default role name is returned.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

Inherited from [ApiBaseField.GetRole](../../ApiBaseField/Methods/GetRole.md).

## Syntax

```javascript
expression.GetRole();
```

`expression` - A variable that represents an [ApiRadiobuttonField](../ApiRadiobuttonField.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string

## Example

Get the role of a form field in a PDF.

```javascript editor-pdf
// Fields that are not attached to any role belong to the default role in a PDF.

// Display the role of a field before and after assigning it in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);

let defaultRole = textField.GetRole();
textField.SetRole("Customer");
textField.SetValue("Role: " + defaultRole + " -> " + textField.GetRole());
```
