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

Get the hyperlink element at a specified position in a presentation.

```javascript editor-pptx
// How do I access a child element within a hyperlink in a presentation?

// Retrieve the element for a hyperlink at a specific position in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(244, 206, 206));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));

const docContent = shape.GetContent();
const paragraph = docContent.GetElement(0);
const run1 = Api.CreateRun();
run1.AddText('Visit ONLYOFFICE');
paragraph.AddElement(run1, 0);
const run2 = Api.CreateRun();
run2.AddText(' for developers');
paragraph.AddElement(run2, 1);

const infoParagraph = Api.CreateParagraph();
let hyperlink, element;

hyperlink = shape.GetTextRange().AddHyperlink('https://api.onlyoffice.com');
element = hyperlink.GetElement(0);
if (element) {
	infoParagraph.AddText('The element at position 0 in the text hyperlink is: ' + element.GetText());
} else {
	infoParagraph.AddText('There is no element at position 0 in the text hyperlink.');
}
infoParagraph.AddLineBreak();

shape.SetHyperlink(Api.CreateHyperlink('https://api.onlyoffice.com', 'ONLYOFFICE for developers'));
hyperlink = shape.GetHyperlink();
element = hyperlink.GetElement(0);
if (element) {
	infoParagraph.AddText('The element at position 0 in the shape hyperlink is: ' + element.GetText());
} else {
	infoParagraph.AddText('There is no element at position 0 in the shape hyperlink.');
}

docContent.Push(infoParagraph);
slide.AddObject(shape);
```
