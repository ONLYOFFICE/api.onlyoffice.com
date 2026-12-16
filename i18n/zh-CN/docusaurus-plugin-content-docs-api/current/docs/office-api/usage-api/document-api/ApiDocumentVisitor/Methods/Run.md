# Run

遍历进入文本块时调用的钩子函数。仅包含段落标记的文本块会被跳过。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.Run(run, start, end);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| run | 必需 | [ApiRun](../../ApiRun/ApiRun.md) |  | 文本块。 |
| start | 可选 | number |  | 按选区遍历部分选中的文本块时，为文本块中第一个选中元素（字符、空格、制表符、换行符、图形对象等）的位置；遍历整个文本块时为 undefined。 |
| end | 可选 | number |  | 按选区遍历部分选中的文本块时，为文本块中最后一个选中元素之后的位置（不包含该元素）；遍历整个文本块时为 undefined。 |

## 返回值

boolean

## 示例

使用文档访问者高亮显示文档中的粗体文本块。

```javascript editor-docx
// The Run hook receives each text run with its formatting, and returning true skips the text of the run.

// Add a paragraph with regular and bold runs and highlight the bold ones in yellow.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
paragraph.AddText("Submit the report ");
const deadline = Api.CreateRun();
deadline.AddText("before Friday");
deadline.SetBold(true);
paragraph.AddElement(deadline);
const rest = Api.CreateRun();
rest.AddText(" and send a copy to the team.");
paragraph.AddElement(rest);

const visitor = doc.GetDocumentVisitor();
visitor.Run = function (run) {
	if (run.GetTextPr().GetBold())
		run.SetHighlight("yellow");
	return true;
};
visitor.Traverse();
```
