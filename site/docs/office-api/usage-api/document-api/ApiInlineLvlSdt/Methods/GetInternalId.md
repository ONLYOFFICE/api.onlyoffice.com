# GetInternalId

Returns an internal ID of the current content control. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened. To get the ID which is saved to the file, use the [ApiInlineLvlSdt#GetId](../../ApiInlineLvlSdt/Methods/GetId.md) method.

## Syntax

```javascript
expression.GetInternalId();
```

`expression` - A variable that represents an [ApiInlineLvlSdt](../ApiInlineLvlSdt.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

string

## Example

Read the internal identifier of an inline content control in a document.

```javascript editor-docx
// How do I obtain the internal ID of an inline content control in a document?

// Display the system-assigned internal ID of an inline content control alongside its text in a document.

const doc = Api.GetDocument();
const firstParagraph = doc.GetElement(0);

const run = Api.CreateRun();
run.AddText("This is an inline text content control.");

const inlineLvlSdt = Api.CreateInlineLvlSdt();
inlineLvlSdt.AddElement(run, 0);
firstParagraph.AddInlineLvlSdt(inlineLvlSdt);

let internalId = inlineLvlSdt.GetInternalId();
const paragraph = Api.CreateParagraph();
paragraph.AddText("Internal Id: " + internalId);
doc.Push(paragraph);
```
