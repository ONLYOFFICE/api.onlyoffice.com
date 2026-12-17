# SetFinal

Marks the form as final (the form preparation is complete and the form is ready to be filled in by roles) or removes this mark. The filled state of the roles is not changed.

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

Mark a form as final to complete its preparation.

```javascript editor-forms
// A final form can only be filled in, so mark it as final at the end of the script.

// Add a role with a filled text form and mark the form as final.

let doc = Api.GetDocument();
let roles = doc.GetFormRoles();
roles.Add("Customer");
let textForm = Api.CreateTextForm({
	key: "Name",
	role: "Customer",
	placeholder: "Enter your name"
});
let paragraph = doc.GetElement(0);
paragraph.AddElement(textForm);
textForm.SetText("John Smith");
roles.SetFinal(true);
```
