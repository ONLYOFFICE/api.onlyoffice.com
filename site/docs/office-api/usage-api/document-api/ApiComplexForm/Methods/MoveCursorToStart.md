# MoveCursorToStart

Moves the cursor to the start of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method.

Inherited from [ApiFormBase.MoveCursorToStart](../../ApiFormBase/Methods/MoveCursorToStart.md).

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiComplexForm](../ApiComplexForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a complex form in a document.

```javascript editor-docx
// The cursor is placed inside the complex form. Use the MoveCursorOutside method to place it before or after the form.

// Place the cursor at the start of the email form that consists of a text form and a domain name.

let doc = Api.GetDocument();
let complexForm = Api.CreateComplexForm({"key": "Email", "tip": "Email", "placeholder": "Start to fill complex form"});
complexForm.Add(Api.CreateTextForm());
complexForm.Add("@onlyoffice.com");
let paragraph = doc.GetElement(0);
paragraph.AddElement(complexForm);
complexForm.MoveCursorToStart();
```
