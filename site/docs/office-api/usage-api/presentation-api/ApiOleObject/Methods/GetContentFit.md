# GetContentFit

Measures whether the content of the current drawing fits: the shape text fits its text area and the drawing is within the slide. The drawing is not changed: the text is measured with the font scale saved in the shape, and autofit is not applied.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

Inherited from [ApiDrawing.GetContentFit](../../ApiDrawing/Methods/GetContentFit.md).

## Syntax

```javascript
expression.GetContentFit();
```

`expression` - A variable that represents an [ApiOleObject](../ApiOleObject.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[ContentFit](../../Enumeration/ContentFit.md) \| null \| undefined

## Example

Check whether the text of a shape fits the shape in a presentation.

```javascript editor-pptx
// How do I find out that the text of a shape on a slide is too long for the shape?

// Add a long text to a small shape, color the shape if the text does not fit and write the measures under it.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(61, 74, 107));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 60 * 36000, 20 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
shape.GetDocContent().GetElement(0).AddText("The quarterly report shows steady growth in every region, with new customers in the north and a strong return rate in the south.");
slide.AddObject(shape);

const fit = shape.GetContentFit();
if (!fit.textFits) {
	shape.Fill(Api.CreateSolidFill(Api.RGB(255, 111, 61)));
}

const result = Api.CreateShape("rect", 200 * 36000, 20 * 36000, fill, stroke);
result.SetPosition(608400, 4320000);
result.GetDocContent().GetElement(0).AddText("Text height: " + Math.round(fit.contentHeight / 36000) + " mm, text area height: " + Math.round(fit.areaHeight / 36000) + " mm, the text fits: " + fit.textFits);
slide.AddObject(result);
```
