# ContentFit

The measures of the drawing content.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| areaHeight | [EMU](../Enumeration/EMU.md) | The height of the shape text area without the insets, or the height of the table. For vertical text, the width of the text area. 0 for other drawings. |
| bottom | [EMU](../Enumeration/EMU.md) | The bottom edge of the drawing on the slide. |
| contentHeight | [EMU](../Enumeration/EMU.md) | The height of the shape text from its start to the end of its last line which is not empty, or the height of the table after its rows are laid out. For vertical text, the width taken by these lines. 0 for other drawings and for a shape without text. |
| fits | boolean | Specifies whether the shape text fits and the drawing is within the slide. |
| fontScale | number | The font scale in percent which the shape text is shrunk to on overflow. 100 if the text is not shrunk. |
| left | [EMU](../Enumeration/EMU.md) | The left edge of the drawing on the slide. A rotated drawing is measured by its bounding box. |
| onSlide | boolean | Specifies whether the drawing is within the slide. |
| right | [EMU](../Enumeration/EMU.md) | The right edge of the drawing on the slide. |
| slideHeight | [EMU](../Enumeration/EMU.md) | The slide height. |
| slideWidth | [EMU](../Enumeration/EMU.md) | The slide width. |
| textFits | boolean | Specifies whether the visible shape text fits its text area. The empty paragraphs and the empty lines at the end of the text are not taken into account, as they show nothing. Always true for a table and for a drawing without text. |
| top | [EMU](../Enumeration/EMU.md) | The top edge of the drawing on the slide. |

## Example

Find the drawings of a slide which do not fit in a presentation.

```javascript editor-pptx
// How do I check all the drawings of a slide for overflowing text and for drawings out of the slide?

// Mark the shapes whose text does not fit in orange and the drawings out of the slide in red.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(61, 74, 107));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const texts = ["Quarterly report", "The quarterly report shows steady growth in every region, with new customers in the north and a strong return rate in the south.", "Next steps"];
const positions = [608400, 3888000, presentation.GetWidth() - 40 * 36000];
for (let i = 0; i < texts.length; i++) {
	const shape = Api.CreateShape("rect", 80 * 36000, 20 * 36000, fill, stroke);
	shape.SetPosition(positions[i], 1267200);
	shape.GetDocContent().GetElement(0).AddText(texts[i]);
	slide.AddObject(shape);
}

const drawings = slide.GetAllDrawings();
for (let i = 0; i < drawings.length; i++) {
	const fit = drawings[i].GetContentFit();
	if (!fit.textFits) {
		drawings[i].Fill(Api.CreateSolidFill(Api.RGB(255, 111, 61)));
	} else if (!fit.onSlide) {
		drawings[i].Fill(Api.CreateSolidFill(Api.RGB(192, 0, 0)));
	}
}
```
