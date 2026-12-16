# GetVertices

Gets vertices of polyline annot.

## Syntax

```javascript
expression.GetVertices();
```

`expression` - A variable that represents an [ApiPolyLineAnnotation](../ApiPolyLineAnnotation.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[Path](../../Enumeration/Path.md)

## Example

Retrieve corner points of a polyline marking in a PDF.

```javascript editor-pdf
// How do I find the corner points of a polyline marking in a PDF?

// Extract all coordinates that define the shape of a polyline marking in a PDF.

let doc = Api.GetDocument();
let vertices = [{x: 100, y: 10}, {x: 150, y: 100}, {x: 50, y: 100}];
let polylineAnnot = Api.CreatePolyLineAnnot([40, 5, 160, 110], vertices);
polylineAnnot.SetBorderColor(Api.RGB(255, 0, 0));
let page = doc.GetPage(0);
page.AddObject(polylineAnnot);
console.log(`Polyline vertices are: ${JSON.stringify(polylineAnnot.GetVertices())}`);
```
