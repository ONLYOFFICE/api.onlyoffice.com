# ParagraphEnd

A hook called when the traversal leaves a paragraph.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.ParagraphEnd(paragraph, start, end);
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

Count the characters of every paragraph with the Text and ParagraphEnd hooks of a document visitor.

```javascript editor-docx
// The ParagraphEnd hook is called after all the text of a paragraph has been visited.

// Add two paragraphs, count the characters of each one and write the counts into a new paragraph.

const doc = Api.GetDocument();
doc.GetElement(0).AddText("Short line.");
const second = Api.CreateParagraph();
second.AddText("A slightly longer line of text.");
doc.Push(second);

const counts = [];
let characters = 0;
const visitor = doc.GetDocumentVisitor();
visitor.Paragraph = function () {
	characters = 0;
	return false;
};
visitor.Text = function (text) {
	characters += text.length;
};
visitor.ParagraphEnd = function () {
	counts.push(characters);
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Characters per paragraph: " + counts.join(", "));
doc.Push(result);
```
