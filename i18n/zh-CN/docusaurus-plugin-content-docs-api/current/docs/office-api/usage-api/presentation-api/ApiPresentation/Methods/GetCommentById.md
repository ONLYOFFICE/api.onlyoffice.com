# GetCommentById

通过 ID 从当前演示文稿返回批注。

## 语法

```javascript
expression.GetCommentById(id);
```

`expression` - 表示 [ApiPresentation](../ApiPresentation.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | string |  | 批注 ID。 |

## 返回值

[ApiComment](../../ApiComment/ApiComment.md) \| null \| undefined

## 示例

通过唯一 ID 获取演示文稿中的特定批注。

```javascript editor-pptx
// How do I look up a comment using its ID in a presentation?

// Store the ID of a slide comment and use it to read the author and text of the comment.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(15 * 36000, 35 * 36000);
slide.AddObject(shape);

slide.AddComment(15 * 36000, 35 * 36000, "Check the numbers", "John Smith");
const commentId = presentation.GetAllComments()[0].GetId();
const comment = presentation.GetCommentById(commentId);

const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Comment by " + comment.GetAuthorName() + ": " + comment.GetText());
```
