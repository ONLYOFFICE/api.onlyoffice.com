# GetAllRoles

Lists all available roles.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.GetAllRoles();
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string[]

## Example

View all user roles defined for the form in a PDF.

```javascript editor-pdf
// Get every role that can fill form fields in a PDF.

// List all the role names in their filling order in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue(roles.GetAllRoles().map(function(role, index) {
    return (index + 1) + ": " + role;
}).join(", "));
```
