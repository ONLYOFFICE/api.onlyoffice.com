# GetElementsCount

Returns a number of elements in the current paragraph.

## Syntax

```javascript
expression.GetElementsCount();
```

`expression` - A variable that represents an [ApiParagraph](../ApiParagraph.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Count the number of elements inside a paragraph in a document.

```javascript editor-docx
// How do I count the elements that make up a paragraph in a document?

// Fill the first run, add a second one and display the resulting element count in a document.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
let firstRun = paragraph.GetElement(0);
firstRun.AddText("The first paragraph element. ");
firstRun.SetBold(true);
let secondRun = Api.CreateRun();
secondRun.AddText("The second paragraph element.");
secondRun.SetItalic(true);
paragraph.AddElement(secondRun);
let count = paragraph.GetElementsCount();
let report = Api.CreateParagraph();
report.AddText("Number of paragraph elements: " + count);
doc.Push(report);
```
