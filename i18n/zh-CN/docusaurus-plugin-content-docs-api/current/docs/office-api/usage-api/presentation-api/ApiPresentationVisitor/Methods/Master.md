# Master

遍历进入幻灯片母版时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Master(master);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| master | 必需 | [ApiMaster](../../ApiMaster/ApiMaster.md) |  | 幻灯片母版。 |

## 返回值

boolean

## 示例

使用演示文稿访问者报告每个幻灯片母版的版式数量。

```javascript editor-pptx
// The Master hook is called for each slide master when the traversal runs with the masters option.

// Traverse the masters of the presentation and write their layout counts into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const counts = [];
const visitor = presentation.GetVisitor();
visitor.Slide = function () {
	return true;
};
visitor.Master = function (master) {
	counts.push(master.GetLayoutsCount());
	return true;
};
visitor.Traverse({masters: true});

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Layouts per master: " + counts.join(", "));
slide.AddObject(result);
```
