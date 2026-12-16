# GetSelectionInfo

返回当前所选内容的描述：选中了什么以及它位于何处。

## 语法

```javascript
expression.GetSelectionInfo();
```

`expression` - 表示 [Api](../presentation-api.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[SelectionInfo](../Enumeration/SelectionInfo.md)

## 示例

获取所选形状的描述，并记录其所在幻灯片、名称和文本。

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
