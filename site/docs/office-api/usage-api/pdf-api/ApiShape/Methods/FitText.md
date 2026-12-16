# FitText

Changes the font size of the shape text so that the text fits the shape height. The text is reduced if it does not fit the shape. If canEnlarge is true, the text is also enlarged to fill the free space of the shape. All the font sizes, the character spacing and the paragraph spacing are changed in the same proportion. The text is never enlarged if it is not wrapped or the shape is resized to fit the text.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.FitText(canEnlarge);
```

`expression` - A variable that represents an [ApiShape](../ApiShape.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| canEnlarge | Optional | boolean | false | Specifies whether the text can be enlarged to fill the shape height. |

## Returns

boolean

## Example

Fit the text of shapes on a PDF page by changing its font size.

```javascript editor-pdf
// Reduce a long text that overflows a small shape and enlarge a short text in the same shape.

// The long text fits the first shape and the short text fills the second shape.

const doc = Api.GetDocument();
const page = doc.GetPage(0);
const fill = Api.CreateSolidFill(Api.RGB(61, 74, 107));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const longShape = Api.CreateShape("rect", Api.MillimetersToEmus(60), Api.MillimetersToEmus(30), fill, stroke);
longShape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(30));
const longRun = longShape.GetContent().GetElement(0).AddText("The quarterly report shows steady growth in every region, with new customers in the north and a strong return rate in the south.");
longRun.SetFontSize(48);
page.AddObject(longShape);

const shortShape = Api.CreateShape("rect", Api.MillimetersToEmus(60), Api.MillimetersToEmus(30), fill, stroke);
shortShape.SetPosition(Api.MillimetersToEmus(100), Api.MillimetersToEmus(30));
const shortRun = shortShape.GetContent().GetElement(0).AddText("Quarterly report");
shortRun.SetFontSize(20);
page.AddObject(shortShape);

longShape.FitText();
shortShape.FitText(true);
```
