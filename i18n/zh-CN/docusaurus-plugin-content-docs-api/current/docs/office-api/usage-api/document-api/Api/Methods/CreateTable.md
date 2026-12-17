# CreateTable

创建具有指定行数和列数的新表格。创建的表格为空，没有任何设置：没有样式、没有边框，也没有宽度。

:::danger[重大变更]
从 9.4.0 版本开始，参数顺序已从 `Api.CreateTable(cols, rows)` 更改为 `Api.CreateTable(rows, cols)`。
:::

## 语法

```javascript
expression.CreateTable(rows, cols);
```

`expression` - 表示 [Api](../Api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| rows | 必需 | number |  | 行数。必须为正整数。 |
| cols | 必需 | number |  | 列数。必须为正整数。 |

## 返回值

[ApiTable](../../ApiTable/ApiTable.md)

## 示例

在文档中插入一个跨越整个页面宽度、带边框的 3x3 表格。

```javascript editor-docx
// How do I add a table to a document?

// Build a new table, give it borders with a table style and stretch it to fill the entire line width in a document.

let doc = Api.GetDocument();
let table = Api.CreateTable(3, 3);
table.SetStyle(doc.GetStyle("Bordered"));
table.SetWidth("percent", 100);
doc.Push(table);
```
