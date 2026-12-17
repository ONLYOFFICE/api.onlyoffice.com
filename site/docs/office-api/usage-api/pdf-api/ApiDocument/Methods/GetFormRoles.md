# GetFormRoles

Returns a collection of form roles.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.GetFormRoles();
```

`expression` - A variable that represents an [ApiDocument](../ApiDocument.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[ApiFormRoles](../../ApiFormRoles/ApiFormRoles.md)

## Example

Retrieve the collection of form roles in a PDF.

```javascript editor-pdf
// Use the collection to manage the roles that fill form fields in a PDF.

// Add roles to the collection and list their names in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");
roles.Add("Seller");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetValue("Roles: " + roles.GetAllRoles().join(", "));
```
