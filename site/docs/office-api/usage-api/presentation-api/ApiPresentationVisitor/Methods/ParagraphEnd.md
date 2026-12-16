# ParagraphEnd

A hook called when the traversal leaves a paragraph.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.ParagraphEnd(paragraph, start, end);
```

`expression` - A variable that represents an [ApiPresentationVisitor](../ApiPresentationVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| paragraph | Required | [ApiParagraph](../../ApiParagraph/ApiParagraph.md) |  | The paragraph. |
| start | Optional | number |  | With a selection traversal of a partly selected paragraph, the index of the first selected element of the paragraph (a run, a hyperlink, an inline content control...); undefined when the whole paragraph is traversed. |
| end | Optional | number |  | With a selection traversal of a partly selected paragraph, the index of the last selected element of the paragraph, inclusive; undefined when the whole paragraph is traversed. |

## Returns

boolean

## Example

Find the longest paragraph of a presentation with a presentation visitor.

```javascript editor-pptx
// The ParagraphEnd hook is called after all the text of a paragraph has been visited.

// Add a shape with three paragraphs, measure the text of each one and make the longest paragraph italic.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 80 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
const content = shape.GetDocContent();
content.GetElement(0).AddText("Goals");
const texts = ["Increase the sales in all regions", "Hire staff"];
for (let i = 0; i < texts.length; ++i) {
	const paragraph = Api.CreateParagraph();
	paragraph.AddText(texts[i]);
	content.Push(paragraph);
}
slide.AddObject(shape);

let length = 0;
let maxLength = -1;
let longest = null;
const visitor = presentation.GetVisitor();
visitor.Paragraph = function () {
	length = 0;
	return false;
};
visitor.Text = function (text) {
	length += text.length;
};
visitor.ParagraphEnd = function (paragraph) {
	if (length > maxLength) {
		maxLength = length;
		longest = paragraph;
	}
};
visitor.Traverse();

longest.SetItalic(true);
```
