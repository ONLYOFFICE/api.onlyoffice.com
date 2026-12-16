# MasterEnd

遍历离开幻灯片母版时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.MasterEnd(master);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| master | 必需 | [ApiMaster](../../ApiMaster/ApiMaster.md) |  | 幻灯片母版。 |

## 返回值

boolean

## 示例

使用演示文稿访问者统计每个幻灯片母版及其版式上的绘图总数。

```javascript editor-pptx
// With the layouts option, the MasterEnd hook is called after the drawings of the master and of all its layouts have been visited.

// Traverse the masters and layouts, count all their drawings and write the totals into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());

const totals = [];
let drawings = 0;
const visitor = presentation.GetVisitor();
visitor.Slide = function () {
	return true;
};
visitor.Master = function () {
	drawings = 0;
	return false;
};
visitor.Drawing = function () {
	drawings += 1;
	return true;
};
visitor.MasterEnd = function () {
	totals.push(drawings);
};
visitor.Traverse({masters: true, layouts: true});

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Drawings per master with its layouts: " + totals.join(", "));
slide.AddObject(result);
```
