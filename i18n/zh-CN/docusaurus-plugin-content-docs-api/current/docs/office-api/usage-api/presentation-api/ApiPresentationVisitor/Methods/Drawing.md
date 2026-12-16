# Drawing

遍历进入图形对象（形状、图片、图表、组合、表格等）时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Drawing(drawing);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| drawing | 必需 | [ApiDrawing](../../ApiDrawing/ApiDrawing.md) |  | 图形对象。 |

## 返回值

boolean

## 示例

使用演示文稿访问者列出幻灯片上绘图的类型。

```javascript editor-pptx
// The Drawing hook receives every drawing, including the drawings inside groups.

// Add a shape and a table to a slide and write the class types of the drawings into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
shape.GetDocContent().GetElement(0).AddText("Agenda");
slide.AddObject(shape);
const table = Api.CreateTable(2, 2);
table.SetPosition(608400, 5400000);
slide.AddObject(table);

const types = [];
const visitor = slide.GetVisitor();
visitor.Drawing = function (drawing) {
	types.push(drawing.GetClassType());
	return true;
};
visitor.Traverse();

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Drawing types: " + types.join(", "));
slide.AddObject(result);
```
