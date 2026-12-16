# ApiDocumentVisitor

表示文档访问器的类。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [BlockLevelSdt](./Methods/BlockLevelSdt.md) | boolean | 遍历进入块级内容控件时调用的钩子函数。 |
| [BlockLevelSdtEnd](./Methods/BlockLevelSdtEnd.md) | boolean | 遍历离开块级内容控件时调用的钩子函数。 |
| [Form](./Methods/Form.md) | boolean | 针对表单调用的钩子函数。遍历不会进入表单内部，也没有离开表单时调用的钩子函数。 |
| [InlineLevelSdt](./Methods/InlineLevelSdt.md) | boolean | 遍历进入内联内容控件时调用的钩子函数。 |
| [InlineLevelSdtEnd](./Methods/InlineLevelSdtEnd.md) | boolean | 遍历离开内联内容控件时调用的钩子函数。 |
| [Paragraph](./Methods/Paragraph.md) | boolean | 遍历进入段落时调用的钩子函数。为其指定一个函数即可处理段落。 |
| [ParagraphEnd](./Methods/ParagraphEnd.md) | boolean | 遍历离开段落时调用的钩子函数。 |
| [Run](./Methods/Run.md) | boolean | 遍历进入文本块时调用的钩子函数。仅包含段落标记的文本块会被跳过。 |
| [RunEnd](./Methods/RunEnd.md) | boolean | 遍历离开文本块时调用的钩子函数。 |
| [Stop](./Methods/Stop.md) | boolean | 停止遍历。当前钩子函数返回后不再调用其他钩子函数。 |
| [Table](./Methods/Table.md) | boolean | 遍历进入表格时调用的钩子函数。 |
| [TableCell](./Methods/TableCell.md) | boolean | 遍历进入表格单元格时调用的钩子函数。 |
| [TableCellEnd](./Methods/TableCellEnd.md) | boolean | 遍历离开表格单元格时调用的钩子函数。 |
| [TableEnd](./Methods/TableEnd.md) | boolean | 遍历离开表格时调用的钩子函数。 |
| [TableRow](./Methods/TableRow.md) | boolean | 遍历进入表格行时调用的钩子函数。 |
| [TableRowEnd](./Methods/TableRowEnd.md) | boolean | 遍历离开表格行时调用的钩子函数。 |
| [Text](./Methods/Text.md) | boolean | 以文本块的文本调用的钩子函数。相互连续的字母、空格、制表符（"\t"）和换行符（"\n"）作为一个字符串传入；文本块中的任何其他元素都会将文本拆分为多次调用。 |
| [Traverse](./Methods/Traverse.md) | boolean | 遍历创建访问者时所基于的文档内容，并为每个节点调用已指定的钩子函数。 |
