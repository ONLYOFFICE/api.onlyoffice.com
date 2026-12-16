# ApiTableRow

表示表格行的类。

ApiTableRow 是 [ApiTableRowPr](../ApiTableRowPr/ApiTableRowPr.md) 的子类。

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| Cells | [ApiTableCell](../ApiTableCell/ApiTableCell.md)[] | 以数组形式返回行的所有单元格。 |

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddRows](./Methods/AddRows.md) | [ApiTable](../ApiTable/ApiTable.md) \| null | 向当前表格添加新行。 |
| [Clear](./Methods/Clear.md) | boolean | 清除当前行的内容。 |
| [GetCell](./Methods/GetCell.md) | [ApiTableCell](../ApiTableCell/ApiTableCell.md) | 通过位置返回单元格。 |
| [GetCellsCount](./Methods/GetCellsCount.md) | number | 返回当前行中的单元格数量。 |
| [GetClassType](./Methods/GetClassType.md) | "tableRow" | 返回 ApiTableRow 类的类型。 |
| [GetHeight](./Methods/GetHeight.md) | [EMU](../Enumeration/EMU.md) \| null | 返回当前表格行的高度。 |
| [GetIndex](./Methods/GetIndex.md) | Number | 返回当前行的索引。 |
| [GetInternalId](./Methods/GetInternalId.md) | string | 返回当前表格行的内部 ID。内部 ID 仅在当前编辑会话中有效：在文档打开期间保持不变，但不会保存到文件中，重新打开文档后可能会不同。 |
| [GetNext](./Methods/GetNext.md) | [ApiTableRow](../ApiTableRow/ApiTableRow.md) \| null | 返回下一行（如果存在）。 |
| [GetParentTable](./Methods/GetParentTable.md) | [ApiTable](../ApiTable/ApiTable.md) \| null | 返回当前行的父表格。 |
| [GetPrevious](./Methods/GetPrevious.md) | [ApiTableRow](../ApiTableRow/ApiTableRow.md) \| null | 返回上一行（如果存在）。 |
| [MergeCells](./Methods/MergeCells.md) | [ApiTableCell](../ApiTableCell/ApiTableCell.md) \| null | 合并当前行中的单元格。 |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | 将光标移动到当前表格行的末尾。光标放置在该行最后一个单元格的末尾。 |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | 将光标移动到当前表格行的开头。光标放置在该行第一个单元格的开头。 |
| [Remove](./Methods/Remove.md) | boolean | 删除当前表格行。 |
| [Search](./Methods/Search.md) | [ApiRange](../ApiRange/ApiRange.md)[] | 在表格行对象的范围内搜索。 |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | 为当前表格行中的所有单元格设置背景颜色。 |
| [SetHeight](./Methods/SetHeight.md) | boolean | 设置当前表格中当前表格行的高度。 |
| [SetRowPr](./Methods/SetRowPr.md) | boolean | 为当前表格行设置属性。 |
| [SetTableHeader](./Methods/SetTableHeader.md) | boolean | 指定当前表格行将在显示此表格的每个新页面顶部重复显示。这使该表格行在每个页面上具有“标题”行的行为。此元素可应用于表格结构顶部的任意数量的行，以生成多行表格标题。 |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | 设置当前行的文本属性。 |
| [ToJSON](./Methods/ToJSON.md) | JSON | 将 ApiTableRowPr 对象转换为 JSON 对象。 |
