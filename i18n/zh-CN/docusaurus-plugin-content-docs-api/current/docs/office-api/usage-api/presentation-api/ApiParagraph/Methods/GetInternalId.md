# GetInternalId

返回当前段落的内部 ID。内部 ID 仅在当前编辑会话中有效：在文档打开期间保持不变，但不会保存到文件中，重新打开文档后可能会不同。

## 语法

```javascript
expression.GetInternalId();
```

`expression` - 表示 [ApiParagraph](../ApiParagraph.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

检索演示文稿中段落的内部 ID。

```javascript editor-pptx
// How do I find the unique identifier for a paragraph in a presentation?

// Access and display the internal ID associated with a specific paragraph in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));
const docContent = shape.GetContent();
const paragraph = docContent.GetElement(0);
paragraph.AddText('This is just a sample text.');

const paragraph2 = Api.CreateParagraph();
paragraph2.AddText('Internal Id: ' + paragraph.GetInternalId());
docContent.Push(paragraph2);
slide.AddObject(shape);
```
