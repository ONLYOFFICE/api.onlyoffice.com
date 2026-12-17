# GetCreationDate

Gets annotation creation date.

Inherited from [ApiBaseAnnotation.GetCreationDate](../../ApiBaseAnnotation/Methods/GetCreationDate.md).

## Syntax

```javascript
expression.GetCreationDate();
```

`expression` - A variable that represents an [ApiBaseMarkupAnnotation](../ApiBaseMarkupAnnotation.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Retrieve the date when an annotation was created in a PDF.

```javascript editor-pdf
// When was an annotation added to the PDF?

// Check the creation timestamp of an annotation in a PDF.

let doc = Api.GetDocument();
let squareAnnot = Api.CreateSquareAnnot([10, 10, 160, 32]);
let page = doc.GetPage(0);
page.AddObject(squareAnnot);
squareAnnot.SetCreationDate(946684800000);
console.log(`Annotation creation date is: ${squareAnnot.GetCreationDate()}`);
```
