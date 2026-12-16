# Form

A hook called for a form. The traversal does not go inside forms, and there is no hook for leaving a form.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Form(form, start, end);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| form | Required | [ApiFormBase](../../ApiFormBase/ApiFormBase.md) |  | The form. |
| start | Optional | number |  | With a selection traversal of a partly selected inline form, the index of the first selected element inside the form; undefined when the whole form is traversed and for a fixed-size form. |
| end | Optional | number |  | With a selection traversal of a partly selected inline form, the index of the last selected element inside the form, inclusive; undefined when the whole form is traversed and for a fixed-size form. |

## Returns

boolean

## Example

List the keys and types of the forms in a document with a document visitor.

```javascript editor-docx
// The Form hook is called once for each form, and the traversal does not go inside forms.

// Add a text form and a check box form, then write their keys and types into a new paragraph.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
const nameForm = Api.CreateTextForm({"key": "Name", "tip": "Enter your name", "placeholder": "Your name"});
paragraph.AddElement(nameForm);
const agreementForm = Api.CreateCheckBoxForm({"key": "Agreement", "tip": "Accept the terms"});
paragraph.AddElement(agreementForm);

const forms = [];
const visitor = doc.GetDocumentVisitor();
visitor.Form = function (form) {
	forms.push(form.GetFormKey() + " (" + form.GetFormType() + ")");
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Forms: " + forms.join(", "));
doc.Push(result);
```
