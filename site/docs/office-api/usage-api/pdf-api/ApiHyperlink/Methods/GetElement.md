# GetElement

Returns the hyperlink element using the position specified.

## Syntax

```javascript
expression.GetElement(nPos);
```

`expression` - A variable that represents an [ApiHyperlink](../ApiHyperlink.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| nPos | Required | number |  | The position where the element which content we want to get must be located. |

## Returns

[ParagraphContent](../../Enumeration/ParagraphContent.md) \| null \| undefined

## Example

Retrieve a specific element from a hyperlink in a PDF.

```javascript editor-pdf
// How do I access individual elements within a hyperlink in a PDF?

// Extract a hyperlink component by its position in a PDF.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill = Api.CreateSolidFill(Api.HexColor('#456789'));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', 150 * 36000, 150 * 36000, fill, stroke);
page.AddObject(shape);

const docContent = shape.GetContent();
let paragraph = docContent.GetElement(0);

let run1 = Api.CreateRun();
run1.AddText("Visit ONLYOFFICE");
paragraph.AddElement(run1, 0);
let run2 = Api.CreateRun();
run2.AddText(" for developers");
paragraph.AddElement(run2, 1);
let hyperlink = shape.GetTextRange().AddHyperlink("https://api.onlyoffice.com");
let element = hyperlink.GetElement(1);
paragraph = Api.CreateParagraph();
paragraph.AddText("Element text: " + element.GetText());
docContent.Push(paragraph);
```
