# GetInternalId

返回当前幻灯片母版的内部 ID。内部 ID 仅在当前编辑会话中有效：在演示文稿打开期间保持不变，但不会保存到文件中，重新打开演示文稿后可能会不同。

## 语法

```javascript
expression.GetInternalId();
```

`expression` - 表示 [ApiMaster](../ApiMaster.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

获取演示文稿中幻灯片母版的内部标识符。

```javascript editor-pptx
// Identify a specific slide master by the ID that the editor assigns to it in a presentation.

// Display the internal ID of the first slide master, which stays valid only while the presentation is open.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const master = presentation.GetMaster(0);
const internalId = master.GetInternalId();

const fill = Api.CreateSolidFill(Api.HexColor('#FADBD8'));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));
const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText('Slide master internal ID: ' + internalId);
slide.AddObject(shape);
```
