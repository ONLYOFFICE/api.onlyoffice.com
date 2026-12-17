# InsertParagraph

在当前段落之前或之后插入段落。

抛出：如果当前段落未添加到任何文档内容中，则抛出错误。

## 语法

```javascript
expression.InsertParagraph(paragraph, sPosition);
```

`expression` - 表示 [ApiParagraph](../ApiParagraph.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| paragraph | 必需 | string \| [ApiParagraph](../../ApiParagraph/ApiParagraph.md) |  | 新段落的文本或要插入的段落。由文本创建的新段落延续当前段落：它具有相同的段落属性和文本属性。 |
| sPosition | 可选 | string | "after" | 相对于当前段落插入段落的位置："before" 或 "after"。任何其他值都将被视为 "after"。 |

## 返回值

[ApiParagraph](../../ApiParagraph/ApiParagraph.md) \| null

## 示例

在 PDF 中将新段落放在现有段落旁边。

```javascript editor-pdf
// How do I add a paragraph at a specific location relative to another paragraph in a PDF?

// Position a paragraph before or after an existing one in a PDF.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape('rect', Api.MillimetersToEmus(300), Api.MillimetersToEmus(130), fill, stroke);
shape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(35));
const docContent = shape.GetContent();
const paragraph = docContent.GetElement(0);
paragraph.AddText('This is the first paragraph.');

const paragraph2 = Api.CreateParagraph();
paragraph2.AddText('This paragraph was inserted after the first one.');
paragraph.InsertParagraph(paragraph2, 'after');
page.AddObject(shape);
```
