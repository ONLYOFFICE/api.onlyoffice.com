# GetAllComments

返回当前幻灯片中的所有批注。

## 语法

```javascript
expression.GetAllComments();
```

`expression` - 表示 [ApiSlide](../ApiSlide.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ApiComment](../../ApiComment/ApiComment.md)[]

## 示例

获取演示文稿中单张幻灯片的批注。

```javascript editor-pptx
// How do I list only the comments that belong to one slide?

// Add comments to two slides and list the comments of the second slide in a shape.

const presentation = Api.GetPresentation();
const firstSlide = presentation.GetSlideByIndex(0);
firstSlide.AddComment(10 * 36000, 10 * 36000, "Comment on the first slide", "John Smith");

const secondSlide = Api.CreateSlide();
presentation.AddSlide(secondSlide);
secondSlide.AddComment(10 * 36000, 10 * 36000, "Check the title", "John Smith");
secondSlide.AddComment(20 * 36000, 10 * 36000, "Update the chart", "Mark Pottato");

const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 130 * 36000, fill, stroke);
shape.SetPosition(15 * 36000, 35 * 36000);
secondSlide.AddObject(shape);

const comments = secondSlide.GetAllComments();
const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Comments on this slide: " + comments.length);
for (let i = 0; i < comments.length; i++) {
	paragraph.AddLineBreak();
	paragraph.AddText(comments[i].GetAuthorName() + ": " + comments[i].GetText());
}
```
