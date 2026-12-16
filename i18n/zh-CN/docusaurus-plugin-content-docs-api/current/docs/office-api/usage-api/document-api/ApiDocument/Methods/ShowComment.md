# ShowComment

通过 ID 显示批注。

## 语法

```javascript
expression.ShowComment(commentId);
```

`expression` - 表示 [ApiDocument](../ApiDocument.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| commentId | 必需 | string \| string[] |  | 批注 ID 或批注 ID 数组。 |

## 返回值

boolean

## 示例

通过 ID 使文档中的特定批注可见。

```javascript editor-docx
// How do I display a comment attached to a text range in a document?

// Reveal a reviewer's comment programmatically so it appears in the comment panel without manual interaction.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
paragraph.AddText('This text has a comment attached to it.');

const range = paragraph.GetRange();
const comment = range.AddComment('Please review this section.', 'John');

if (comment) {
	doc.ShowComment(comment.GetId());
	const resultParagraph = Api.CreateParagraph();
	const author = comment.GetAuthorName();
	resultParagraph.AddText('Comment by ' + author + ' is now displayed.');
	doc.Push(resultParagraph);
}
```
