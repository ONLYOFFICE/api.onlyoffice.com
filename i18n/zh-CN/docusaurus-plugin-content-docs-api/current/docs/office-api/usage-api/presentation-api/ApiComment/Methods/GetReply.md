# GetReply

返回指定的批注回复。

## 语法

```javascript
expression.GetReply(nIndex);
```

`expression` - 表示 [ApiComment](../ApiComment.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| nIndex | 可选 | Number | 0 | 批注回复索引。 |

## 返回值

[ApiCommentReply](../../ApiCommentReply/ApiCommentReply.md) \| null \| undefined

## 示例

通过索引获取演示文稿中批注的回复。

```javascript editor-pptx
// How do I read one specific reply in a comment thread on a slide?

// Add two replies to a slide comment and show the author and text of the second reply.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(15 * 36000, 35 * 36000);
slide.AddObject(shape);

slide.AddComment(15 * 36000, 35 * 36000, "Are these figures final?", "John Smith");
const comment = presentation.GetAllComments()[0];
comment.AddReply("Not yet, the March data is missing.", "Mark Potato", "uid-2");
comment.AddReply("Updated, the figures are final now.", "Anna Smith", "uid-3");
const reply = comment.GetReply(1);

const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Second reply by " + reply.GetAuthorName() + ": " + reply.GetText());
```
