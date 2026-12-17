# GetInternalId

返回当前绘图对象的内部 ID。内部 ID 仅在当前编辑会话中有效：在演示文稿打开期间保持不变，但不会保存到文件中，重新打开演示文稿后可能会不同。

继承自 [ApiDrawing.GetInternalId](../../ApiDrawing/Methods/GetInternalId.md)。

## 语法

```javascript
expression.GetInternalId();
```

`expression` - 表示 [ApiOleObject](../ApiOleObject.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

获取演示文稿中形状的唯一标识符。

```javascript editor-pptx
// How do I retrieve the internal ID assigned to a shape in a presentation?

// Extract and display the unique internal ID of a drawing object in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.HexColor('#FADBD8'));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));

const internalId = shape.GetInternalId();

const docContent = shape.GetContent();
const paragraph = docContent.GetElement(0);
paragraph.AddText('Drawing internal ID: ' + internalId);
slide.AddObject(shape);
```
