# MoveCursorToEnd

Moves the cursor to the end of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method.

Inherited from [ApiFormBase.MoveCursorToEnd](../../ApiFormBase/Methods/MoveCursorToEnd.md).

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiDateForm](../ApiDateForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the end of a date form in a document.

```javascript editor-docx
// The cursor is placed inside the date form. Use the MoveCursorOutside method to place it before or after the form.

// Place the cursor after the last character of the date.

let doc = Api.GetDocument();
let dateForm = Api.CreateDateForm({"key": "Nowadays", "tip": "Enter current date", "placeholder": "Your date here", "format": "mm.dd.yyyy", "lang": "en-US"});
let paragraph = doc.GetElement(0);
paragraph.AddElement(dateForm);
dateForm.SetDate(new Date());
dateForm.MoveCursorToEnd();
```
