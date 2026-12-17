# MoveCursorToStart

Moves the cursor to the start of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method.

Inherited from [ApiFormBase.MoveCursorToStart](../../ApiFormBase/Methods/MoveCursorToStart.md).

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiComboBoxForm](../ApiComboBoxForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a combo box form in a document.

```javascript editor-docx
// The cursor is placed inside the combo box form. Use the MoveCursorOutside method to place it before or after the form.

// Place the cursor before the first character of the selected list value.

let doc = Api.GetDocument();
let comboBoxForm = Api.CreateComboBoxForm({"key": "Personal information", "tip": "Choose your country", "placeholder": "Country", "editable": false, "autoFit": false, "items": ["Latvia", "USA", "UK"]});
let paragraph = doc.GetElement(0);
paragraph.AddElement(comboBoxForm);
comboBoxForm.SelectListValue("Latvia");
comboBoxForm.MoveCursorToStart();
```
