# GetElementsCount

Returns a number of items of the combo box / drop-down list content control.

## Syntax

```javascript
expression.GetElementsCount();
```

`expression` - A variable that represents an [ApiContentControlList](../ApiContentControlList.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

number

## Example

Count the number of entries in a dropdown list content control in a document.

```javascript editor-docx
// How do I find out how many items are in a combo box list in a document?

// Check the total number of selectable options available in a list control in a document.

let doc = Api.GetDocument();
let cc = Api.CreateComboBoxContentControl([{display: "Mercury", value: "planet1"}, {display: "Venus", value: "planet2"}, {display: "Earth", value: "planet3"}, {display: "Mars", value: "planet4"}], 2);
doc.GetElement(0).AddElement(cc);
let contentControlList = cc.GetDropdownList();
let count = contentControlList.GetElementsCount();
let paragraph = Api.CreateParagraph();
paragraph.AddText("Number of items in the list: " + count);
doc.AddElement(0, paragraph);
```
