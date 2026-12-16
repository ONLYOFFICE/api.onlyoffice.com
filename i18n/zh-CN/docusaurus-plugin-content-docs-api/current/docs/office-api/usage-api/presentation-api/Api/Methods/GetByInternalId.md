# GetByInternalId

通过内部 ID 返回对象。内部 ID 仅在当前编辑会话中有效：在演示文稿打开期间保持不变，但不会保存到文件中，重新打开演示文稿后可能会不同。

## 语法

```javascript
expression.GetByInternalId(id);
```

`expression` - 表示 [Api](../Api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | string |  | 对象的内部 ID。 |

## 返回值

[Drawing](../../Enumeration/Drawing.md) \| [ApiDocumentContent](../../ApiDocumentContent/ApiDocumentContent.md) \| [ApiParagraph](../../ApiParagraph/ApiParagraph.md) \| [ApiMaster](../../ApiMaster/ApiMaster.md) \| null

## 示例

通过内部 ID 查找形状并在演示文稿中显示其类类型。

```javascript editor-pptx
// Pass the ID returned by GetInternalId to get the same shape back in a presentation.

// Find a shape by an internal ID that stays valid only while the presentation is open.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.HexColor('#FADBD8'));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));
slide.AddObject(shape);

const internalId = shape.GetInternalId();
const found = Api.GetByInternalId(internalId);

const paragraph = found.GetDocContent().GetElement(0);
paragraph.AddText('Found object class type: ' + found.GetClassType());
```
