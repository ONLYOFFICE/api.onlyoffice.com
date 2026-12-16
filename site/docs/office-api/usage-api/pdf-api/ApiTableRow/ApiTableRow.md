# ApiTableRow

Class representing a table row.

ApiTableRow is a subclass of [ApiTableRowPr](../ApiTableRowPr/ApiTableRowPr.md).

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [AddRows](./Methods/AddRows.md) | [ApiTable](../ApiTable/ApiTable.md) \| null | Adds the new rows to the current table. |
| [Clear](./Methods/Clear.md) | boolean | Clears the content from the current row. |
| [GetCell](./Methods/GetCell.md) | [ApiTableCell](../ApiTableCell/ApiTableCell.md) | Returns a cell by its position in the current row. |
| [GetCellsCount](./Methods/GetCellsCount.md) | number | Returns a number of cells in the current row. |
| [GetClassType](./Methods/GetClassType.md) | "tableRow" | Returns the type of the ApiTableRow class. |
| [GetHeight](./Methods/GetHeight.md) | [EMU](../Enumeration/EMU.md) | Gets the height from the current table row. |
| [GetIndex](./Methods/GetIndex.md) | Number | Returns the current row index. |
| [GetInternalId](./Methods/GetInternalId.md) | string | Returns an internal ID of the current table row. The internal ID is valid only for the current editing session: it stays the same while the document is open, but it is not saved to the file and can be different after the document is reopened. |
| [GetNext](./Methods/GetNext.md) | [ApiTableRow](../ApiTableRow/ApiTableRow.md) \| null | Returns the next row if exists. |
| [GetParentTable](./Methods/GetParentTable.md) | [ApiTable](../ApiTable/ApiTable.md) \| null | Returns the parent table of the current row. |
| [GetPrevious](./Methods/GetPrevious.md) | [ApiTableRow](../ApiTableRow/ApiTableRow.md) \| null | Returns the previous row if exists. |
| [MergeCells](./Methods/MergeCells.md) | [ApiTableCell](../ApiTableCell/ApiTableCell.md) \| null | Merges the cells in the current row. |
| [Remove](./Methods/Remove.md) | boolean | Removes the current table row. |
| [SetBackgroundColor](./Methods/SetBackgroundColor.md) | boolean | Sets the background color to all cells in the current table row. |
| [SetHeight](./Methods/SetHeight.md) | boolean | Sets the height to the current table row. |
| [SetRowPr](./Methods/SetRowPr.md) | boolean | Sets the properties to the current table row. |
| [SetTableHeader](./Methods/SetTableHeader.md) | boolean | Specifies that the current table row will be repeated at the top of each new page wherever this table is displayed. |
| [SetTextPr](./Methods/SetTextPr.md) | boolean | Sets the text properties to the current row. |
