# MoveCursorToStart

Moves the cursor to the start of the current form. The cursor is placed inside the form. To place it before or after the form, use the MoveCursorOutside method.

Inherited from [ApiFormBase.MoveCursorToStart](../../ApiFormBase/Methods/MoveCursorToStart.md).

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiSignatureForm](../ApiSignatureForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a signature form in a document.

```javascript editor-docx
// The cursor is placed inside the signature form. Use the MoveCursorOutside method to place it before or after the form.

// Place the cursor at the start of the empty signature form.

let doc = Api.GetDocument();
let signatureForm = Api.CreateSignatureForm({"key": "Signature", "tip": "Please sign here", "placeholder": "Signature"});
let paragraph = doc.GetElement(0);
paragraph.AddElement(signatureForm);
signatureForm.MoveCursorToStart();
```
