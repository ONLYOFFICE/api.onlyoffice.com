# ContentFit

绘图内容的测量结果。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| areaHeight | [EMU](../Enumeration/EMU.md) | 形状文本区域去除内边距后的高度，或表格的高度。对于竖排文本，为文本区域的宽度。对于其他绘图，为 0。 |
| bottom | [EMU](../Enumeration/EMU.md) | 绘图在幻灯片上的下边缘。 |
| contentHeight | [EMU](../Enumeration/EMU.md) | 形状文本从开头到最后一个非空行末尾的高度，或表格各行排版后的高度。对于竖排文本，为这些行所占的宽度。对于其他绘图和没有文本的形状，为 0。 |
| fits | boolean | 指定形状文本是否适合以及绘图是否位于幻灯片内。 |
| fontScale | number | 溢出时形状文本缩小到的字体缩放比例（以百分比表示）。如果文本未缩小，则为 100。 |
| left | [EMU](../Enumeration/EMU.md) | 绘图在幻灯片上的左边缘。旋转的绘图按其边界框测量。 |
| onSlide | boolean | 指定绘图是否位于幻灯片内。 |
| right | [EMU](../Enumeration/EMU.md) | 绘图在幻灯片上的右边缘。 |
| slideHeight | [EMU](../Enumeration/EMU.md) | 幻灯片的高度。 |
| slideWidth | [EMU](../Enumeration/EMU.md) | 幻灯片的宽度。 |
| textFits | boolean | 指定形状的可见文本是否适合其文本区域。文本末尾的空段落和空行不计算在内，因为它们不显示任何内容。对于表格和没有文本的绘图，始终为 true。 |
| top | [EMU](../Enumeration/EMU.md) | 绘图在幻灯片上的上边缘。 |

## 示例

在演示文稿中查找幻灯片上不适合的绘图。

```javascript editor-pptx
// How do I check all the drawings of a slide for overflowing text and for drawings out of the slide?

// Mark the shapes whose text does not fit in orange and the drawings out of the slide in red.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(61, 74, 107));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const texts = ["Quarterly report", "The quarterly report shows steady growth in every region, with new customers in the north and a strong return rate in the south.", "Next steps"];
const positions = [608400, 3888000, presentation.GetWidth() - 40 * 36000];
for (let i = 0; i < texts.length; i++) {
	const shape = Api.CreateShape("rect", 80 * 36000, 20 * 36000, fill, stroke);
	shape.SetPosition(positions[i], 1267200);
	shape.GetDocContent().GetElement(0).AddText(texts[i]);
	slide.AddObject(shape);
}

const drawings = slide.GetAllDrawings();
for (let i = 0; i < drawings.length; i++) {
	const fit = drawings[i].GetContentFit();
	if (!fit.textFits) {
		drawings[i].Fill(Api.CreateSolidFill(Api.RGB(255, 111, 61)));
	} else if (!fit.onSlide) {
		drawings[i].Fill(Api.CreateSolidFill(Api.RGB(192, 0, 0)));
	}
}
```
