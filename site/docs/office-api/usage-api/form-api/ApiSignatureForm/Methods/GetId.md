# GetId

Returns a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) method.

Inherited from [ApiFormBase.GetId](../../ApiFormBase/Methods/GetId.md).

## Syntax

```javascript
expression.GetId();
```

`expression` - A variable that represents an [ApiSignatureForm](../ApiSignatureForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Read the ID assigned to a signature form in a document.

```javascript editor-forms
// Check the ID that was set for a signature form with the SetId method in a document.

// Display the signature form ID that is saved to the file and stays the same after the document is reopened.

let doc = Api.GetDocument();
let signatureForm = Api.CreateSignatureForm({"key": "Signature", "tip": "Please sign here", "placeholder": "Signature"});
let paragraph = doc.GetElement(0);
paragraph.AddElement(signatureForm);
signatureForm.SetId(1001);
let formId = signatureForm.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Form ID: " + formId);
doc.Push(paragraph);
```
