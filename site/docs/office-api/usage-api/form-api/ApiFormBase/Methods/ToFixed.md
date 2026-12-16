# ToFixed

Converts the current form to a fixed size form.

## Syntax

```javascript
expression.ToFixed(width, height, keepPosition);
```

`expression` - A variable that represents an [ApiFormBase](../ApiFormBase.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| width | Required | [twips](../../Enumeration/twips.md) |  | The wrapper shape width measured in twentieths of a point (1/1440 of an inch). |
| height | Required | [twips](../../Enumeration/twips.md) |  | The wrapper shape height measured in twentieths of a point (1/1440 of an inch). |
| keepPosition | Optional | boolean |  | Specifies whether to keep the form position on the page. If true, the position is kept (it can be a little bit slow, because it runs the document calculation). If false, the form is moved to the top left corner of the page. If not specified, the position is kept only if the document has already been calculated, otherwise the form is moved to the top left corner of the page. |

## Returns

boolean

## Example

Convert a form field to a fixed-size block in a document.

```javascript editor-forms
// How do I set a specific width and height for a form field in a document?

// Lock a form's dimensions so layout does not shift when content changes.

let doc = Api.GetDocument();
let textForm = Api.CreateTextForm({"key": "Personal information", "tip": "Enter your first name", "required": true, "placeholder": "First name", "comb": true, "maxCharacters": 10, "cellWidth": 3, "multiLine": false, "autoFit": false});
let paragraph = doc.GetElement(0);
paragraph.AddElement(textForm);
textForm.ToFixed(10 * 240, 2 * 240);
let fixed = textForm.IsFixed();
paragraph = Api.CreateParagraph();
paragraph.AddText("The first form from this document has a fixed size: " + fixed);
doc.Push(paragraph);
```
