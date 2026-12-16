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
| id | Required | string |  | the object internal ID. |

## Returns

[FloatObject](../../Enumeration/FloatObject.md) \| [ApiDocumentContent](../../ApiDocumentContent/ApiDocumentContent.md) \| [ApiParagraph](../../ApiParagraph/ApiParagraph.md) \| [ApiTableRow](../../ApiTableRow/ApiTableRow.md) \| [ApiTableCell](../../ApiTableCell/ApiTableCell.md)

## Example

Look up a paragraph by its internal ID and display its text in a PDF.

```javascript editor-pdf
// Pass the ID returned by GetInternalId to get the same paragraph back in a PDF.

// Find a paragraph by an internal ID that stays valid only while the PDF is open.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));
const docContent = shape.GetContent();
const paragraph = docContent.GetElement(0);
paragraph.AddText('Original paragraph text.');

const internalId = paragraph.GetInternalId();
const found = Api.GetByInternalId(internalId);

const resultParagraph = Api.CreateParagraph();
resultParagraph.AddText('Found object class type: ' + found.GetClassType());
resultParagraph.AddLineBreak();
resultParagraph.AddText('Found paragraph text: ' + found.GetText());
docContent.Push(resultParagraph);
page.AddObject(shape);
```
