# MoveCursorToStart

Moves the cursor to the start of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method.

Inherited from [ApiFormBase.MoveCursorToStart](../../ApiFormBase/Methods/MoveCursorToStart.md).

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiCheckBoxForm](../ApiCheckBoxForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a checkbox form in a document.

```javascript editor-docx
// The cursor is placed inside the checkbox form. Use the MoveCursorOutside method to place it before or after the form.

// Place the cursor before the checkbox symbol.

let doc = Api.GetDocument();
let checkBoxForm = Api.CreateCheckBoxForm({"key": "Marital status", "tip": "Specify your marital status", "placeholder": "Marital status", "radio": false});
let paragraph = doc.GetElement(0);
paragraph.AddElement(checkBoxForm);
paragraph.AddText(" Married");
checkBoxForm.SetChecked(true);
checkBoxForm.MoveCursorToStart();
```
