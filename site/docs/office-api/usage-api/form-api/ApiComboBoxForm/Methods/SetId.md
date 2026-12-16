# SetId

Specifies a unique ID for the current form. This ID is saved to the file, unlike the internal ID returned by the [ApiFormBase#GetInternalId](../../ApiFormBase/Methods/GetInternalId.md) method.

Inherited from [ApiFormBase.SetId](../../ApiFormBase/Methods/SetId.md).

## Syntax

```javascript
expression.SetId(id);
```

`expression` - A variable that represents an [ApiComboBoxForm](../ApiComboBoxForm.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | number |  | The numerical ID which will be specified for the current form. |

## Returns

boolean

## Example

Assign a unique ID to a combo box form in a document.

```javascript editor-forms
// Set a custom ID for a combo box form to tell it apart from other forms in a document.

// Give a combo box form an ID that is saved to the file, unlike the internal ID which can change after reopening.

let doc = Api.GetDocument();
let comboBoxForm = Api.CreateComboBoxForm({"key": "Personal information", "tip": "Choose your country", "required": true, "placeholder": "Country", "editable": false, "autoFit": false, "items": ["Latvia", "USA", "UK"]});
let paragraph = doc.GetElement(0);
paragraph.AddElement(comboBoxForm);
comboBoxForm.SetId(1001);
let formId = comboBoxForm.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Form ID: " + formId);
doc.Push(paragraph);
```
