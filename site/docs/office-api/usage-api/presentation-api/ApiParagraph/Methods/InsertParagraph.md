# InsertParagraph

Inserts a paragraph before or after the current paragraph.

Throws: Error if the current paragraph is not added to any document content.

## Syntax

```javascript
expression.InsertParagraph(paragraph, sPosition);
```

`expression` - A variable that represents an [ApiParagraph](../ApiParagraph.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| paragraph | Required | string \| [ApiParagraph](../../ApiParagraph/ApiParagraph.md) |  | The text of the new paragraph or the paragraph to insert. A new paragraph created from the text continues the current one: it gets the same paragraph and text properties. |
| sPosition | Optional | string | "after" | Where to insert the paragraph relative to the current one: "before" or "after". Any other value is treated as "after". |

## Returns

[ApiParagraph](../../ApiParagraph/ApiParagraph.md) \| null

## Example

Insert a paragraph at the specified position in a presentation.

```javascript editor-pptx
// How do I add a new paragraph before or after an existing one in a presentation?

// Add a paragraph at a specific location in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));
const docContent = shape.GetContent();
const paragraph = docContent.GetElement(0);
paragraph.AddText('This is the first paragraph.');

const paragraph2 = Api.CreateParagraph();
paragraph2.AddText('This paragraph was inserted after the first one.');
paragraph.InsertParagraph(paragraph2, 'after');
slide.AddObject(shape);
```
