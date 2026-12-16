# GetId

Returns a unique ID for the current content control. This ID is saved to the file, unlike the internal ID returned by the [ApiBlockLvlSdt#GetInternalId](../../ApiBlockLvlSdt/Methods/GetInternalId.md) method.

## Syntax

```javascript
expression.GetId();
```

`expression` - A variable that represents an [ApiBlockLvlSdt](../ApiBlockLvlSdt.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Read the ID assigned to a content control in a document.

```javascript editor-docx
// How do I get the ID of a content control in a document?

// Retrieve a content control's identifier and display it as text in a document.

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
