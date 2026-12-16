# Layout

遍历进入幻灯片版式时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Layout(layout);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| layout | 必需 | [ApiLayout](../../ApiLayout/ApiLayout.md) |  | 幻灯片版式。 |

## 返回值

boolean

## 示例

使用演示文稿访问者列出幻灯片版式的名称。

```javascript editor-pptx
// The Layout hook is called for each slide layout when the traversal runs with the layouts option.

// Traverse the layouts of the presentation and write their names into a shape on the first slide.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const names = [];
const visitor = presentation.GetVisitor();
visitor.Slide = function () {
	return true;
};
visitor.Layout = function (layout) {
	names.push(layout.GetName());
	return true;
};
visitor.Traverse({layouts: true});

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Layouts: " + names.join(", "));
slide.AddObject(result);
```
