# Text

A hook called with the text of a run. Letters, spaces, tabs ("\t") and line breaks ("\n") that follow one another come as one string; any other run element splits the text into separate calls.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Text(text);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| text | Required | string |  | The text. |

## Returns

boolean

## Example

Count the words of a document with a document visitor.

```javascript editor-docx
// The Text hook receives the text of runs in pieces, so the pieces are joined before counting.

// Add two paragraphs, count their words and write the result into a new paragraph.

const doc = Api.GetDocument();
doc.GetElement(0).AddText("The quarterly report is ready.");
const second = Api.CreateParagraph();
second.AddText("Please review it before the meeting.");
doc.Push(second);

let text = "";
const visitor = doc.GetDocumentVisitor();
visitor.Text = function (piece) {
	text += piece;
};
visitor.ParagraphEnd = function () {
	text += " ";
};
visitor.Traverse();

const words = text.split(/\s+/).filter(function (word) {
	return word !== "";
});
const result = Api.CreateParagraph();
result.AddText("Words: " + words.length);
doc.Push(result);
```
