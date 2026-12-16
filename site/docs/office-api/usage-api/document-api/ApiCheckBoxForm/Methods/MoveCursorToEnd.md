# MoveCursorToEnd

Moves the cursor to the end of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method.

Inherited from [ApiFormBase.MoveCursorToEnd](../../ApiFormBase/Methods/MoveCursorToEnd.md).

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiCheckBoxForm](../ApiCheckBoxForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the end of a checkbox form in a document.

```javascript editor-docx
// The cursor is placed inside the checkbox form. Use the MoveCursorOutside method to place it before or after the form.

// Place the cursor after the checkbox symbol.

let doc = Api.GetDocument();
let checkBoxForm = Api.CreateCheckBoxForm({"key": "Marital status", "tip": "Specify your marital status", "placeholder": "Marital status", "radio": false});
let paragraph = doc.GetElement(0);
paragraph.AddElement(checkBoxForm);
paragraph.AddText(" Married");
checkBoxForm.SetChecked(true);
checkBoxForm.MoveCursorToEnd();
```
