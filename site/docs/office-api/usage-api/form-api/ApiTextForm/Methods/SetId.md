# SetId

Specifies a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) method.

Inherited from [ApiFormBase.SetId](../../ApiFormBase/Methods/SetId.md).

## Syntax

```javascript
expression.SetId(id);
```

`expression` - A variable that represents an [ApiTextForm](../ApiTextForm.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | number |  | The numerical ID which will be specified for the current form. |

## Returns

boolean

## Example

Assign a unique ID to a text form in a document.

```javascript editor-forms
// Set a custom ID for a text form to tell it apart from other forms in a document.

// Give a text form an ID that is saved to the file, unlike the internal ID which can change after reopening.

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
