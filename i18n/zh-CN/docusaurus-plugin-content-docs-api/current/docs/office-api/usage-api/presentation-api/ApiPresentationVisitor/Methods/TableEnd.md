# TableEnd

遍历离开表格时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.TableEnd(table);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| table | 必需 | [ApiTable](../../ApiTable/ApiTable.md) |  | 表格。 |

## 返回值

boolean

## 示例

使用演示文稿访问者统计演示文稿中每个表格的单元格数。

```javascript editor-pptx
// The TableEnd hook is called after all the rows and cells of a table have been visited.

// Add two tables to a slide, count their cells and write the counts into a shape.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const small = Api.CreateTable(2, 2);
small.SetPosition(608400, 1267200);
slide.AddObject(small);
const large = Api.CreateTable(3, 4);
large.SetPosition(608400 + 160 * 36000, 1267200);
slide.AddObject(large);

const counts = [];
let cells = 0;
const visitor = presentation.GetVisitor();
visitor.Table = function () {
	cells = 0;
	return false;
};
visitor.TableCell = function () {
	cells += 1;
	return true;
};
visitor.TableEnd = function () {
	counts.push(cells);
};
visitor.Traverse();

const result = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
result.SetPosition(608400, 3600000);
result.GetDocContent().GetElement(0).AddText("Cells per table: " + counts.join(", "));
slide.AddObject(result);
```
