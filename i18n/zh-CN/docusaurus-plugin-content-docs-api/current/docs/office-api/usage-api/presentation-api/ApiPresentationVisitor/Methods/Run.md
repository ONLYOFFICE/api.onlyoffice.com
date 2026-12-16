# Run

遍历进入文本块时调用的钩子函数。仅包含段落标记的文本块会被跳过。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Run(run, start, end);
```

`expression` - 表示 [ApiPresentationVisitor](../ApiPresentationVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| run | 必需 | [ApiRun](../../ApiRun/ApiRun.md) |  | 文本块。 |
| start | 可选 | number |  | 按选区遍历部分选中的文本块时，为文本块中第一个选中元素（字符、空格、制表符、换行符、图形对象等）的位置；遍历整个文本块时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的文本块时，为文本块中最后一个选中元素之后的位置（不包含该元素）；遍历整个文本块时为 undefined。 |

## 返回值

boolean

## 示例

使用演示文稿访问者为演示文稿中的粗体文本块添加下划线。

```javascript editor-pptx
// The Run hook receives each text run with its formatting, and returning true skips the text of the run.

// Add a shape with regular and bold runs and underline the bold ones.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const fill = Api.CreateSolidFill(Api.RGB(51, 51, 51));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = Api.CreateShape("rect", 300 * 36000, 60 * 36000, fill, stroke);
shape.SetPosition(608400, 1267200);
const paragraph = shape.GetDocContent().GetElement(0);
paragraph.AddText("Submit the report ");
const deadline = Api.CreateRun();
deadline.AddText("before Friday");
deadline.SetBold(true);
paragraph.AddElement(deadline);
slide.AddObject(shape);

const visitor = presentation.GetVisitor();
visitor.Run = function (run) {
	if (run.GetTextPr().GetBold())
		run.SetUnderline(true);
	return true;
};
visitor.Traverse();
```
