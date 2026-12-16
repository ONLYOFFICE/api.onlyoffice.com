# IsFinal

Checks if the form is final (the form preparation is complete and the form is ready to be filled in by roles).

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

Check if a form is final.

```javascript editor-forms
// The structure of a final form cannot be changed, only its forms can be filled in.

// Add and fill in a text form for a new role only if the form is not final yet.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
if (!roles.IsFinal()) {
    roles.Add("Customer");
    let textForm = Api.CreateTextForm({
        key: "Name",
        role: "Customer",
        placeholder: "Enter your name"
    });
    let paragraph = doc.GetElement(0);
    paragraph.AddElement(textForm);
    textForm.SetText("John Smith");
}
```
