# GetModDate

Gets annotation last modification date.

Inherited from [ApiBaseAnnotation.GetModDate](../../ApiBaseAnnotation/Methods/GetModDate.md).

## Syntax

```javascript
expression.GetModDate();
```

`expression` - A variable that represents an [ApiBaseMarkupAnnotation](../ApiBaseMarkupAnnotation.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Retrieve the last modification date of an annotation in a PDF.

```javascript editor-pdf
// When was an annotation last modified in a PDF?

// Check the last update timestamp of an annotation in a PDF.

let doc = Api.GetDocument();
let squareAnnot = Api.CreateSquareAnnot([10, 10, 160, 32]);
let page = doc.GetPage(0);
page.AddObject(squareAnnot);
squareAnnot.SetModDate(946684800000);
console.log(`Annotation mod date is: ${squareAnnot.GetModDate()}`);
```
