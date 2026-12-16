# SetHorPosition

Sets the absolute measurement for the horizontal positioning of the floating object.

Inherited from [ApiDrawing.SetHorPosition](../../ApiDrawing/Methods/SetHorPosition.md).

## Syntax

```javascript
expression.SetHorPosition(sRelativeFrom, nDistance, bPercent);
```

`expression` - A variable that represents an [ApiOleObject](../ApiOleObject.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| sRelativeFrom | Required | [RelFromH](../../Enumeration/RelFromH.md) |  | The document element which will be taken as a countdown point for the object horizontal alignment. |
| nDistance | Required | [EMU](../../Enumeration/EMU.md) \| number |  | The distance from the left edge of the document element to the left edge of the floating object. Use EMU for absolute distance or a number for percent (1 = 1%) when bPercent=true. |
| bPercent | Optional | boolean | false | The option defining whether the horizontal alignment offset is specified in percent. |

## Returns

boolean

## Example

Position a floating shape at a specific horizontal location in a document.

```javascript editor-docx
// How do I place a shape next to a page margin in a document?

// Place two shapes at different horizontal offsets relative to page and margin anchors in a document.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("This is a paragraph with a shape. ");
paragraph.AddText("The text wraps the rectangular box that bounds the object. ");
paragraph.AddText("The distance between the shape and the text is half an inch (457200 English measure units).");
let gs1 = Api.CreateGradientStop(Api.RGB(255, 213, 191), 0);
let gs2 = Api.CreateGradientStop(Api.RGB(255, 111, 61), 100000);
let fill = Api.CreateRadialGradientFill([gs1, gs2]);
let stroke = Api.CreateStroke(0, Api.CreateNoFill());
let drawing = Api.CreateShape("rect", 1908000, 1404000, fill, stroke);
drawing.SetDistances(457200, 457200, 457200, 0);
drawing.SetWrappingStyle("square");
drawing.SetHorPosition("rightMargin", 0);
paragraph.AddDrawing(drawing);
paragraph = Api.CreateParagraph();
paragraph.AddText("This is another paragraph.");
doc.Push(paragraph);
paragraph = Api.CreateParagraph();
paragraph.AddText("The shape is aligned next to the right margin horizontally.");
doc.Push(paragraph);
paragraph = Api.CreateParagraph();
paragraph.AddText("The next blue shape is aligned next to the left margin horizontally by 10% percent.");
fill = Api.CreateSolidFill(Api.RGB(91, 155, 213));
stroke = Api.CreateStroke(0, Api.CreateNoFill());
drawing = Api.CreateShape("rect", 1908000, 1404000, fill, stroke);
drawing.SetDistances(457200, 457200, 457200, 0);
drawing.SetWrappingStyle("square");
drawing.SetHorPosition("page", 5, true);
paragraph.AddDrawing(drawing);
doc.Push(paragraph);
```
