# FitText

更改形状文本的字号，使文本适应形状的高度。如果文本不适合形状，则缩小文本。如果 canEnlarge 为 true，文本还会放大以填满形状的剩余空间。所有字号、字符间距和段落间距按相同比例更改。如果文本不换行或形状会根据文本调整大小，则文本永远不会放大。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.FitText(canEnlarge);
```

`expression` - 表示 [ApiShape](../ApiShape.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| canEnlarge | 可选 | boolean | false | 指定文本是否可以放大以填充形状高度。 |

## 返回值

boolean

## 示例

通过更改字号使幻灯片上形状的文本适应形状。

```javascript editor-pptx
// Reduce a long text that overflows a small shape and enlarge a short text in the same shape.

// The long text fits the first shape and the short text fills the second shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(61, 74, 107));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const longShape = Api.CreateShape("rect", Api.MillimetersToEmus(100), Api.MillimetersToEmus(50), fill, stroke);
longShape.SetPosition(Api.MillimetersToEmus(20), Api.MillimetersToEmus(40));
slide.AddObject(longShape);
const longRun = longShape.GetDocContent().GetElement(0).AddText("The quarterly report shows steady growth in every region, with new customers in the north and a strong return rate in the south.");
longRun.SetFontSize(72);

const shortShape = Api.CreateShape("rect", Api.MillimetersToEmus(100), Api.MillimetersToEmus(50), fill, stroke);
shortShape.SetPosition(Api.MillimetersToEmus(140), Api.MillimetersToEmus(40));
slide.AddObject(shortShape);
const shortRun = shortShape.GetDocContent().GetElement(0).AddText("Quarterly report");
shortRun.SetFontSize(24);

longShape.FitText();
shortShape.FitText(true);
```
