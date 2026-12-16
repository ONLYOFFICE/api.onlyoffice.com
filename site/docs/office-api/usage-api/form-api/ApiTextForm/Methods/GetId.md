# GetId

Returns a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) method.

Inherited from [ApiFormBase.GetId](../../ApiFormBase/Methods/GetId.md).

## Syntax

```javascript
expression.GetId();
```

`expression` - A variable that represents an [ApiTextForm](../ApiTextForm.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Read the ID assigned to a text form in a document.

```javascript editor-forms
// Check the ID that was set for a text form with the SetId method in a document.

// Display the text form ID that is saved to the file and stays the same after the document is reopened.

let doc = Api.GetDocument();
let textForm = Api.CreateTextForm({"key": "Personal information", "tip": "Enter your first name", "required": true, "placeholder": "First name", "comb": true, "maxCharacters": 10, "cellWidth": 3, "multiLine": false, "autoFit": false});
let paragraph = doc.GetElement(0);
paragraph.AddElement(textForm);
textForm.SetId(1001);
let formId = textForm.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Form ID: " + formId);
doc.Push(paragraph);
```
