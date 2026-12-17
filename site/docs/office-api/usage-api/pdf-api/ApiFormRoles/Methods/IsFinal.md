# IsFinal

Checks if the form is final (the form preparation is complete and the form is ready to be filled in by roles).

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.IsFinal();
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Check if a form is final in a PDF.

```javascript editor-pdf
// The structure of a final form cannot be changed, only its fields can be filled in.

// Add and fill in a text field for a new role only if the form is not final yet in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
if (!roles.IsFinal()) {
    roles.Add("Customer");
    let textField = Api.CreateTextField([10, 10, 300, 32]);
    page.AddObject(textField);
    textField.SetRole("Customer");
    textField.SetValue("John Smith");
}
```
