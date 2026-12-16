# Paragraph

A hook called when the traversal enters a paragraph. Assign a function to it to process paragraphs.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Paragraph(paragraph, start, end);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| paragraph | Required | [ApiParagraph](../../ApiParagraph/ApiParagraph.md) |  | The paragraph. |
| start | Optional | number |  | With a selection traversal of a partly selected paragraph, the index of the first selected element of the paragraph (a run, a hyperlink, an inline content control...); undefined when the whole paragraph is traversed. |
| end | Optional | number |  | With a selection traversal of a partly selected paragraph, the index of the last selected element of the paragraph, inclusive; undefined when the whole paragraph is traversed. |

## Returns

boolean

## Example

Make every paragraph that starts with "Note" bold with a document visitor.

```javascript editor-docx
// The Paragraph hook receives each paragraph of the document, including the paragraphs inside table cells.

// Add three paragraphs and make bold the ones whose text starts with "Note".

const doc = Api.GetDocument();
doc.GetElement(0).AddText("Note: the meeting starts at 10:00.");
const details = Api.CreateParagraph();
details.AddText("The agenda will be sent later.");
doc.Push(details);
const reminder = Api.CreateParagraph();
reminder.AddText("Note: bring the quarterly report.");
doc.Push(reminder);

const visitor = doc.GetDocumentVisitor();
visitor.Paragraph = function (paragraph) {
	if (paragraph.GetText().indexOf("Note") === 0)
		paragraph.SetBold(true);
	return true;
};
visitor.Traverse();
```
