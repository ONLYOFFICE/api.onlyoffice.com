# SetId

Specifies a unique ID for the current content control. This ID is saved to the file, unlike the internal ID returned by the [ApiInlineLvlSdt#GetInternalId](../../ApiInlineLvlSdt/Methods/GetInternalId.md) method.

## Syntax

```javascript
expression.SetId(id);
```

`expression` - A variable that represents an [ApiInlineLvlSdt](../ApiInlineLvlSdt.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | number |  | The numerical ID which will be specified for the current content control. |

## Returns

boolean

## Example

Assign a unique identifier to an inline content control in a document.

```javascript editor-docx
// How do I give an inline content control a specific ID in a document?

// Tag a content control with a known ID so it can be retrieved by reference later in a document.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
let inlineLvlSdt = Api.CreateInlineLvlSdt();
let run = Api.CreateRun();
run.AddText("This is an inline text content control with an ID set to it.");
inlineLvlSdt.AddElement(run, 0);
inlineLvlSdt.SetId(1234567890);
paragraph.AddInlineLvlSdt(inlineLvlSdt);
let contentControlId = inlineLvlSdt.GetId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Id: " + contentControlId);
doc.Push(paragraph);
```
