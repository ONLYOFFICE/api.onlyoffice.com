# ApiDocumentVisitor

Class representing a document visitor.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [BlockLevelSdt](./Methods/BlockLevelSdt.md) | boolean | A hook called when the traversal enters a block content control. |
| [BlockLevelSdtEnd](./Methods/BlockLevelSdtEnd.md) | boolean | A hook called when the traversal leaves a block content control. |
| [Form](./Methods/Form.md) | boolean | A hook called for a form. The traversal does not go inside forms, and there is no hook for leaving a form. |
| [InlineLevelSdt](./Methods/InlineLevelSdt.md) | boolean | A hook called when the traversal enters an inline content control. |
| [InlineLevelSdtEnd](./Methods/InlineLevelSdtEnd.md) | boolean | A hook called when the traversal leaves an inline content control. |
| [Paragraph](./Methods/Paragraph.md) | boolean | A hook called when the traversal enters a paragraph. Assign a function to it to process paragraphs. |
| [ParagraphEnd](./Methods/ParagraphEnd.md) | boolean | A hook called when the traversal leaves a paragraph. |
| [Run](./Methods/Run.md) | boolean | A hook called when the traversal enters a text run. A run that contains only the paragraph mark is skipped. |
| [RunEnd](./Methods/RunEnd.md) | boolean | A hook called when the traversal leaves a text run. |
| [Stop](./Methods/Stop.md) | boolean | Stops the traversal. No further hooks are called after the current one returns. |
| [Table](./Methods/Table.md) | boolean | A hook called when the traversal enters a table. |
| [TableCell](./Methods/TableCell.md) | boolean | A hook called when the traversal enters a table cell. |
| [TableCellEnd](./Methods/TableCellEnd.md) | boolean | A hook called when the traversal leaves a table cell. |
| [TableEnd](./Methods/TableEnd.md) | boolean | A hook called when the traversal leaves a table. |
| [TableRow](./Methods/TableRow.md) | boolean | A hook called when the traversal enters a table row. |
| [TableRowEnd](./Methods/TableRowEnd.md) | boolean | A hook called when the traversal leaves a table row. |
| [Text](./Methods/Text.md) | boolean | A hook called with the text of a run. Letters, spaces, tabs ("\t") and line breaks ("\n") that follow one another come as one string; any other run element splits the text into separate calls. |
| [Traverse](./Methods/Traverse.md) | boolean | Traverses the document content the visitor was created from and calls the assigned hooks for every node. |
