# ApiPresentationVisitor

Class representing a presentation visitor. It walks slides, layouts, masters, speaker notes, drawings (including the drawings nested in groups, table cells and chart titles) and the paragraphs and runs of their text. Assign functions to the hooks to be notified; return true from a hook to skip the subtree of that node.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Methods

The following table lists the available methods.

| Method | Returns | Description |
| ------ | ------- | ----------- |
| [Drawing](./Methods/Drawing.md) | boolean | A hook called when the traversal enters a drawing (a shape, an image, a chart, a group, a table...). |
| [DrawingEnd](./Methods/DrawingEnd.md) | boolean | A hook called when the traversal leaves a drawing (a shape, an image, a chart, a group, a table...). |
| [Layout](./Methods/Layout.md) | boolean | A hook called when the traversal enters a slide layout. |
| [LayoutEnd](./Methods/LayoutEnd.md) | boolean | A hook called when the traversal leaves a slide layout. |
| [Master](./Methods/Master.md) | boolean | A hook called when the traversal enters a slide master. |
| [MasterEnd](./Methods/MasterEnd.md) | boolean | A hook called when the traversal leaves a slide master. |
| [Notes](./Methods/Notes.md) | boolean | A hook called when the traversal enters a speaker notes page. |
| [NotesEnd](./Methods/NotesEnd.md) | boolean | A hook called when the traversal leaves a speaker notes page. |
| [Paragraph](./Methods/Paragraph.md) | boolean | A hook called when the traversal enters a paragraph. Assign a function to it to process paragraphs. |
| [ParagraphEnd](./Methods/ParagraphEnd.md) | boolean | A hook called when the traversal leaves a paragraph. |
| [Run](./Methods/Run.md) | boolean | A hook called when the traversal enters a text run. A run that contains only the paragraph mark is skipped. |
| [RunEnd](./Methods/RunEnd.md) | boolean | A hook called when the traversal leaves a text run. |
| [Slide](./Methods/Slide.md) | boolean | A hook called when the traversal enters a slide. |
| [SlideEnd](./Methods/SlideEnd.md) | boolean | A hook called when the traversal leaves a slide. |
| [Stop](./Methods/Stop.md) | boolean | Stops the traversal. No further hooks are called after the current one returns. |
| [Table](./Methods/Table.md) | boolean | A hook called when the traversal enters a table. It is called after the Drawing hook for the same table. |
| [TableCell](./Methods/TableCell.md) | boolean | A hook called when the traversal enters a table cell. |
| [TableCellEnd](./Methods/TableCellEnd.md) | boolean | A hook called when the traversal leaves a table cell. |
| [TableEnd](./Methods/TableEnd.md) | boolean | A hook called when the traversal leaves a table. |
| [TableRow](./Methods/TableRow.md) | boolean | A hook called when the traversal enters a table row. |
| [TableRowEnd](./Methods/TableRowEnd.md) | boolean | A hook called when the traversal leaves a table row. |
| [Text](./Methods/Text.md) | boolean | A hook called with the text of a run. Letters, spaces, tabs ("\t") and line breaks ("\n") that follow one another come as one string; any other run element splits the text into separate calls. |
| [Traverse](./Methods/Traverse.md) | boolean | Traverses the object the visitor was created from and calls the assigned hooks for every node. |
