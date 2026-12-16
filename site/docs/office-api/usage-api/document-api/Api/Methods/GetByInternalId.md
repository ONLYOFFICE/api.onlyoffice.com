# GetByInternalId

Returns the object by its internal ID. Internal IDs are valid only for the current editing session: they stay the same while the document is open, but they are not saved to the file and can be different after the document is reopened.

## Syntax

```javascript
expression.GetByInternalId(id);
```

`expression` - A variable that represents an [Api](../Api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | string |  | The object internal ID. |

## Returns

object \| null \| undefined

## Example

Look up a paragraph by its unique ID and display its content in a document.

```javascript editor-docx
// How do I find a specific element by its ID in a document?

// Retrieve a paragraph using its identifier and show its type and text in a document.

const doc = Api.GetDocument();

const paragraph = doc.GetElement(0);
paragraph.AddText('Original paragraph text.');
const internalId = paragraph.GetInternalId();

const found = Api.GetByInternalId(internalId);

const resultParagraph = Api.CreateParagraph();
resultParagraph.AddText('Found object class type: ' + found.GetClassType());
resultParagraph.AddLineBreak();
resultParagraph.AddText('Found paragraph text: ' + found.GetText());
doc.Push(resultParagraph);
```
