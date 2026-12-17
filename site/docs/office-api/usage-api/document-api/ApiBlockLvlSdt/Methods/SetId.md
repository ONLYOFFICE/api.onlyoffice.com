# SetId

Specifies a unique ID for the current content control. This ID is saved to the file, unlike the internal ID returned by the [ApiBlockLvlSdt#GetInternalId](../../ApiBlockLvlSdt/Methods/GetInternalId.md) method.

## Syntax

```javascript
expression.SetId(id);
```

`expression` - A variable that represents an [ApiBlockLvlSdt](../ApiBlockLvlSdt.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | number |  | The numerical ID which will be specified for the current content control. |

## Returns

This method doesn't return any data.

## Example

Assign a unique identifier to a content control in a document.

```javascript editor-docx
// How do I give a content control a specific ID in a document?

// Label a content control with a custom ID and verify it was applied in a document.

let doc = Api.GetDocument();
let blockLvlSdt = Api.CreateBlockLvlSdt();
blockLvlSdt.SetId(1234567890);
blockLvlSdt.GetContent().GetElement(0).AddText("This is a block text content control with an ID set to it.");
doc.AddElement(0, blockLvlSdt);

let contentControlId = blockLvlSdt.GetId();
let paragraph = Api.CreateParagraph();
paragraph.AddText("Id: " + contentControlId);
doc.Push(paragraph);
```
