# MoveCursorToElement

Moves the cursor to the start or end of the specified element. It is the same as calling the MoveCursorToStart or MoveCursorToEnd method of the element.

The cursor is placed inside the element: for a table, at the start of its first cell or at the end of its last cell; for a content control, inside the control. For a drawing, the cursor is placed before or after it. If there is any selection in the document, it will be removed. The element must be attached to the document.

## Syntax

```javascript
expression.MoveCursorToElement(element, isStart);
```

`expression` - A variable that represents an [ApiDocument](../ApiDocument.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| element | Required | [DocumentElement](../../Enumeration/DocumentElement.md) \| [ParagraphContent](../../Enumeration/ParagraphContent.md) \| [ApiDocument](../../ApiDocument/ApiDocument.md) \| [ApiDocumentContent](../../ApiDocumentContent/ApiDocumentContent.md) \| [ApiTableRow](../../ApiTableRow/ApiTableRow.md) \| [ApiTableCell](../../ApiTableCell/ApiTableCell.md) \| [ApiDrawing](../../ApiDrawing/ApiDrawing.md) \| [ApiBookmark](../../ApiBookmark/ApiBookmark.md) \| [ApiComment](../../ApiComment/ApiComment.md) \| [ApiRange](../../ApiRange/ApiRange.md) |  | The element to move the cursor to. |
| isStart | Optional | boolean | true | Specifies whether to move the cursor to the start (**true**) or end (**false**) of the element. |

## Returns

boolean

## Example

Move the cursor to the start or end of any supported element in a document.

```javascript editor-docx
// Pass a table, paragraph, run, content control, drawing, comment, bookmark or another element; the cursor moves to its start by default.

// Place the cursor at the end of a table and then at the start of a content control, entering text at each position.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("The cursor is moved to elements of different types.");
let table = Api.CreateTable(2, 2);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
let blockLvlSdt = Api.CreateBlockLvlSdt();
blockLvlSdt.GetContent().GetElement(0).AddText("Text inside the content control.");
doc.Push(blockLvlSdt);
doc.MoveCursorToElement(table, false);
doc.EnterText("End of the table");
doc.MoveCursorToElement(blockLvlSdt);
doc.EnterText("Start of the content control. ");
```
