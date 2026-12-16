# GetByInternalId

Returns an object by its internal ID. Internal IDs are valid only for the current editing session: they stay the same while the presentation is open, but they are not saved to the file and can be different after the presentation is reopened.

## Syntax

```javascript
expression.GetByInternalId(id);
```

`expression` - A variable that represents an [Api](../Api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | Required | string |  | The internal ID of the object. |

## Returns

[Drawing](../../Enumeration/Drawing.md) \| [ApiDocumentContent](../../ApiDocumentContent/ApiDocumentContent.md) \| [ApiParagraph](../../ApiParagraph/ApiParagraph.md) \| [ApiMaster](../../ApiMaster/ApiMaster.md) \| null

## Example

Look up a shape by its internal ID and display its class type in a presentation.

```javascript editor-pptx
// Pass the ID returned by GetInternalId to get the same shape back in a presentation.

// Find a shape by an internal ID that stays valid only while the presentation is open.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.HexColor('#FADBD8'));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));
slide.AddObject(shape);

const internalId = shape.GetInternalId();
const found = Api.GetByInternalId(internalId);

const paragraph = found.GetDocContent().GetElement(0);
paragraph.AddText('Found object class type: ' + found.GetClassType());
```
