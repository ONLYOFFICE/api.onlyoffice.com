# ApiPresentationVisitor

表示演示文稿访问器的类。它会遍历幻灯片、版式、母版、演讲者备注、绘图对象（包括嵌套在组合、表格单元格和图表标题中的绘图对象）及其文本的段落和文本块。为钩子分配函数即可接收通知；从钩子返回 true 可跳过该节点的子树。

:::note
此功能仅在 ONLYOFFICE Docs 付费版本中可用。
:::

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [Drawing](./Methods/Drawing.md) | boolean | 遍历进入图形对象（形状、图片、图表、组合、表格等）时调用的钩子函数。 |
| [DrawingEnd](./Methods/DrawingEnd.md) | boolean | 遍历离开图形对象（形状、图片、图表、组合、表格等）时调用的钩子函数。 |
| [Layout](./Methods/Layout.md) | boolean | 遍历进入幻灯片版式时调用的钩子函数。 |
| [LayoutEnd](./Methods/LayoutEnd.md) | boolean | 遍历离开幻灯片版式时调用的钩子函数。 |
| [Master](./Methods/Master.md) | boolean | 遍历进入幻灯片母版时调用的钩子函数。 |
| [MasterEnd](./Methods/MasterEnd.md) | boolean | 遍历离开幻灯片母版时调用的钩子函数。 |
| [Notes](./Methods/Notes.md) | boolean | 遍历进入演讲者备注页时调用的钩子函数。 |
| [NotesEnd](./Methods/NotesEnd.md) | boolean | 遍历离开演讲者备注页时调用的钩子函数。 |
| [Paragraph](./Methods/Paragraph.md) | boolean | 遍历进入段落时调用的钩子函数。为其指定一个函数即可处理段落。 |
| [ParagraphEnd](./Methods/ParagraphEnd.md) | boolean | 遍历离开段落时调用的钩子函数。 |
| [Run](./Methods/Run.md) | boolean | 遍历进入文本块时调用的钩子函数。仅包含段落标记的文本块会被跳过。 |
| [RunEnd](./Methods/RunEnd.md) | boolean | 遍历离开文本块时调用的钩子函数。 |
| [Slide](./Methods/Slide.md) | boolean | 遍历进入幻灯片时调用的钩子函数。 |
| [SlideEnd](./Methods/SlideEnd.md) | boolean | 遍历离开幻灯片时调用的钩子函数。 |
| [Stop](./Methods/Stop.md) | boolean | 停止遍历。当前钩子函数返回后不再调用其他钩子函数。 |
| [Table](./Methods/Table.md) | boolean | 遍历进入表格时调用的钩子函数。它在同一表格的 Drawing 钩子函数之后调用。 |
| [TableCell](./Methods/TableCell.md) | boolean | 遍历进入表格单元格时调用的钩子函数。 |
| [TableCellEnd](./Methods/TableCellEnd.md) | boolean | 遍历离开表格单元格时调用的钩子函数。 |
| [TableEnd](./Methods/TableEnd.md) | boolean | 遍历离开表格时调用的钩子函数。 |
| [TableRow](./Methods/TableRow.md) | boolean | 遍历进入表格行时调用的钩子函数。 |
| [TableRowEnd](./Methods/TableRowEnd.md) | boolean | 遍历离开表格行时调用的钩子函数。 |
| [Text](./Methods/Text.md) | boolean | 以文本块的文本调用的钩子函数。相互连续的字母、空格、制表符（"\t"）和换行符（"\n"）作为一个字符串传入；文本块中的任何其他元素都会将文本拆分为多次调用。 |
| [Traverse](./Methods/Traverse.md) | boolean | 遍历创建访问者时所基于的对象，并为每个节点调用已指定的钩子函数。 |
