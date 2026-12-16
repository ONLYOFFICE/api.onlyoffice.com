# Paragraph

A hook called when the traversal enters a paragraph. Assign a function to it to process paragraphs.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Paragraph(paragraph, start, end);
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

Make every paragraph that mentions a word bold in a presentation with a presentation visitor.

```javascript editor-pptx
// The Paragraph hook receives the paragraphs of shapes, tables and other drawings on all slides.

// Add shapes to two slides and make bold the paragraphs that contain the word "Deadline".

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const plan = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
plan.SetPosition(608400, 1267200);
plan.GetDocContent().GetElement(0).AddText("Deadline: March 31");
slide.AddObject(plan);
const second = Api.CreateSlide();
presentation.AddSlide(second);
const tasks = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
tasks.SetPosition(608400, 1267200);
const content = tasks.GetDocContent();
content.GetElement(0).AddText("Collect the feedback");
const deadline = Api.CreateParagraph();
deadline.AddText("Deadline: April 15");
content.Push(deadline);
second.AddObject(tasks);

const visitor = presentation.GetVisitor();
visitor.Paragraph = function (paragraph) {
	if (paragraph.GetText().indexOf("Deadline") !== -1)
		paragraph.SetBold(true);
	return true;
};
visitor.Traverse();
```
