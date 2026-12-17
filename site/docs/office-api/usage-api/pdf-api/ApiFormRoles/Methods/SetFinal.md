# SetFinal

Marks the form as final (the form preparation is complete and the form is ready to be filled in by roles) or removes this mark. The filled state of the roles is not changed.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.SetFinal(isFinal);
```

`expression` - A variable that represents an [ApiFormRoles](../ApiFormRoles.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| isFinal | Optional | boolean | true | Specifies whether the form is final. |

## Returns

boolean

## Example

Mark a form as final to complete its preparation in a PDF.

```javascript editor-pdf
// A final form can only be filled in, so mark it as final at the end of the script.

// Add a role with a filled text field and mark the form as final in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let roles = doc.GetFormRoles();
roles.Add("Customer");

let textField = Api.CreateTextField([10, 10, 300, 32]);
page.AddObject(textField);
textField.SetRole("Customer");
textField.SetValue("John Smith");

roles.SetFinal(true);
```
