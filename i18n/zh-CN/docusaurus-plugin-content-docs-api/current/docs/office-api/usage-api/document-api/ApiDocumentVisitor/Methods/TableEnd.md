# TableEnd

遍历离开表格时调用的钩子函数。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 语法

```javascript
expression.TableEnd(table);
```

`expression` - 表示 [ApiDocumentVisitor](../ApiDocumentVisitor.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| table | 必需 | [ApiTable](../../ApiTable/ApiTable.md) |  | 表格。 |

## 返回值

boolean

## 示例

使用文档访问者查找文档中嵌套表格的最大层级。

```javascript editor-docx
// The Table and TableEnd hooks enclose the rows of a table, so they can track how deep the current table is.

// Put a table inside a table cell and write the maximum nesting level into a new paragraph.

const doc = Api.GetDocument();
const outer = Api.CreateTable(2, 2);
outer.SetStyle(doc.GetStyle("Bordered"));
const inner = Api.CreateTable(2, 2);
inner.SetStyle(doc.GetStyle("Bordered"));
outer.GetCell(0, 0).GetContent().Push(inner);
doc.Push(outer);

let depth = 0;
let maxDepth = 0;
const visitor = doc.GetDocumentVisitor();
visitor.Table = function () {
	depth += 1;
	maxDepth = Math.max(maxDepth, depth);
	return false;
};
visitor.TableEnd = function () {
	depth -= 1;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Maximum table nesting level: " + maxDepth);
doc.Push(result);
```
