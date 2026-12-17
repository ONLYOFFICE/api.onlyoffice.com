# GetOpacity

Gets annotation opacity.

Inherited from [ApiBaseAnnotation.GetOpacity](../../ApiBaseAnnotation/Methods/GetOpacity.md).

## Syntax

```javascript
expression.GetOpacity();
```

`expression` - A variable that represents an [ApiBaseMarkupAnnotation](../ApiBaseMarkupAnnotation.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[percentage](../../Enumeration/percentage.md)

## Example

Retrieve the transparency level of an annotation in a PDF.

```javascript editor-pdf
// How transparent is an annotation in a PDF?

// Check the opacity value that controls how see-through an annotation appears in a PDF.

let doc = Api.GetDocument();
let squareAnnot = Api.CreateSquareAnnot([10, 10, 160, 32]);
let page = doc.GetPage(0);
page.AddObject(squareAnnot);
console.log(`Annotation opacity is: ${squareAnnot.GetOpacity()}`);
```
