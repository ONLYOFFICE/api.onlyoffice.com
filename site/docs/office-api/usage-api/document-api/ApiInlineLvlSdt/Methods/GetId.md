# GetId

Returns a unique ID for the current content control. This ID is saved to the file, unlike the internal ID returned by the [ApiInlineLvlSdt#GetInternalId](../../ApiInlineLvlSdt/Methods/GetInternalId.md) method.

## Syntax

```javascript
expression.GetId();
```

`expression` - A variable that represents an [ApiInlineLvlSdt](../ApiInlineLvlSdt.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Read the identifier assigned to an inline content control in a document.

```javascript editor-docx
// How do I retrieve the ID of an inline content control in a document?

// Verify the custom ID set on an inline content control by printing it to the page in a document.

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
