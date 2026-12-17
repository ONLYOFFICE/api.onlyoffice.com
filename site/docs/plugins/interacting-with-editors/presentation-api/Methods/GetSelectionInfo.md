# GetSelectionInfo

Returns the description of the current selection: what is selected and where it is.

## Syntax

```javascript
expression.GetSelectionInfo();
```

`expression` - A variable that represents an [Api](../presentation-api.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

[SelectionInfo](../Enumeration/SelectionInfo.md)

## Example

Get the description of the selected shape and log its slide, name and text.

```javascript
// The description says what is selected: drawings, text in a drawing, table cells or slides, and where it is.

// Add a shape with text, select it and read the description of the selection.

window.Asc.plugin.callCommand(function() {
    let slide = Api.GetPresentation().GetSlideByIndex(0);
    let fill = Api.CreateSolidFill(Api.CreateRGBColor(255, 111, 61));
    let stroke = Api.CreateStroke(0, Api.CreateNoFill());
    let shape = Api.CreateShape("rect", 150 * 36000, 50 * 36000, fill, stroke);
    shape.SetPosition(608400, 1267200);
    shape.GetDocContent().GetElement(0).AddText("Quarterly targets");
    slide.AddObject(shape);
    shape.Select();
}, false, true, function() {
    window.Asc.plugin.executeMethod("GetSelectionInfo", [], function(info) {
        if (info.type === "drawing") {
            let drawing = info.drawings[0];
            console.log("Slide " + info.slide + ": " + drawing.name + " - " + drawing.text);
        }
    });
});
```
