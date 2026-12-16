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

在文档中相对于现有段落插入新段落。

```javascript editor-docx
// How do I add a paragraph after another paragraph in a document?

// Place a second paragraph immediately after the first without pushing to the end in a document.

let doc = Api.GetDocument();
let paragraph1 = doc.GetElement(0);
paragraph1.AddText("This is just a sample text.");
let paragraph2 = Api.CreateParagraph();
paragraph2.AddText("This paragraph was inserted here.");
paragraph1.InsertParagraph(paragraph2, "after");
```
