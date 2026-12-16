# Run

A hook called when the traversal enters a text run. A run that contains only the paragraph mark is skipped.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Run(run, start, end);
```

`expression` - A variable that represents an [ApiPresentationVisitor](../ApiPresentationVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| run | Required | [ApiRun](../../ApiRun/ApiRun.md) |  | The run. |
| start | Optional | number |  | With a selection traversal of a partly selected run, the position of the first selected run element (a character, a space, a tab, a line break, a drawing...); undefined when the whole run is traversed. |
| end | Optional | number |  | With a selection traversal of a partly selected run, the position after the last selected run element, exclusive; undefined when the whole run is traversed. |

## Returns

boolean

## Example

Underline the bold runs of a presentation with a presentation visitor.

```javascript editor-pptx
// The Run hook receives each text run with its formatting, and returning true skips the text of the run.

// Add a shape with regular and bold runs and underline the bold ones.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Submit the report ");
const deadline = Api.CreateRun();
deadline.AddText("before Friday");
deadline.SetBold(true);
paragraph.AddElement(deadline);
slide.AddObject(shape);

const visitor = presentation.GetVisitor();
visitor.Run = function (run) {
	if (run.GetTextPr().GetBold())
		run.SetUnderline(true);
	return true;
};
visitor.Traverse();
```
