# FollowLayoutBackground

将版式背景设置为幻灯片的背景。

## 语法

```javascript
expression.FollowLayoutBackground();
```

`expression` - 表示 [ApiSlide](../ApiSlide.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将布局的背景应用于演示文稿中的幻灯片。

```javascript editor-pptx
// How do I use a layout's background for a slide in a presentation?

// Set the slide's background to match the layout it uses in a presentation.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);

const layout = slide.GetLayout();
const fill = Api.CreateSolidFill(Api.RGB(255, 111, 61));
layout.SetBackground(fill);
slide.SetBackground(Api.CreateSolidFill(Api.RGB(255, 255, 255)));
slide.FollowLayoutBackground();
```
