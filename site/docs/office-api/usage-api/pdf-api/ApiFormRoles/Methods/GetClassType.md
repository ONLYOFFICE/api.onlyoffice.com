# GetClassType

Returns a type of the ApiFormRoles class.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.GetClassType();
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

"formRoles"

## Example

Identify the object type of a form roles collection in a PDF.

```javascript editor-pdf
// Useful for determining what kind of object this is in a PDF.

// Retrieve the classification name of the roles collection in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();

let textField = Api.CreateTextField([10, 10, 160, 32]);
page.AddObject(textField);
textField.SetValue(roles.GetClassType());
```
