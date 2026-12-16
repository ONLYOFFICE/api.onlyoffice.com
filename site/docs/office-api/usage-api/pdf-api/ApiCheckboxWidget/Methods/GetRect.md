# GetRect

Gets widget rect.

Inherited from [ApiBaseWidget.GetRect](../../ApiBaseWidget/Methods/GetRect.md).

## Syntax

```javascript
expression.GetRect();
```

`expression` - A variable that represents an [ApiCheckboxWidget](../ApiCheckboxWidget.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[Rect](../../Enumeration/Rect.md)

## Example

Get the bounding box dimensions of a form field widget in a PDF.

```javascript editor-pdf
// How do I find the size and position of a widget in a PDF?

// Retrieve the rectangle boundaries of a form field widget in a PDF.

let doc = Api.GetDocument();
let page = doc.GetPage(0);
let textField = Api.CreateTextField([10, 10, 160, 30]);
page.AddObject(textField);

let widgets = textField.GetAllWidgets();
console.log(`Annotation rect is: ${widgets[0].GetRect()}`);
```
