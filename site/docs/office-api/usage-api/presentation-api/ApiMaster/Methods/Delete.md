# Delete

Deletes the specified object from the parent if it exists.

:::note
Master can't be deleted if it's the last one in the presentation.
:::

## Syntax

```javascript
expression.Delete();
```

`expression` - A variable that represents an [ApiMaster](../ApiMaster.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Delete a slide master from a presentation.

```javascript editor-pptx
// How do I delete a slide master in a presentation?

// Remove an existing slide master in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
const master = Api.CreateMaster();
presentation.AddMaster(presentation.GetMastersCount(), master);

const countBefore = presentation.GetMastersCount();
master.Delete();
const countAfter = presentation.GetMastersCount();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("flowChartMagneticTape", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
shape.SetSize(300 * 36000, 130 * 36000);
const docContent = shape.GetDocContent();
const paragraph = docContent.GetElement(0);
paragraph.SetJc("left");
paragraph.AddText("Number of masters before deletion: " + countBefore);
paragraph.AddLineBreak();
paragraph.AddText("Number of masters after deletion: " + countAfter);
slide.RemoveAllObjects();
slide.AddObject(shape);
```
