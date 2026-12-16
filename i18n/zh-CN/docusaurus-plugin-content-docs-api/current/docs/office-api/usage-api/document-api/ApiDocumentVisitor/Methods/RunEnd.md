# RunEnd

遍历离开文本块时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.RunEnd(run, start, end);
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

使用文档访问者查找文档中最长的文本块。

```javascript editor-docx
// The RunEnd hook is called after all the text of a run has been visited.

// Add a paragraph with three runs, measure the text of each one and make the longest run italic.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
const texts = ["Short. ", "This run has the longest text. ", "Medium run."];
for (let i = 0; i < texts.length; ++i) {
	const run = Api.CreateRun();
	run.AddText(texts[i]);
	paragraph.AddElement(run);
}

let length = 0;
let maxLength = -1;
let longest = null;
const visitor = doc.GetDocumentVisitor();
visitor.Run = function () {
	length = 0;
	return false;
};
visitor.Text = function (text) {
	length += text.length;
};
visitor.RunEnd = function (run) {
	if (length > maxLength) {
		maxLength = length;
		longest = run;
	}
};
visitor.Traverse();

longest.SetItalic(true);
```
