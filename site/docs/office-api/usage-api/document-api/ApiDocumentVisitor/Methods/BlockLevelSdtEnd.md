# BlockLevelSdtEnd

A hook called when the traversal leaves a block content control.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.BlockLevelSdtEnd(contentControl, start, end);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| contentControl | Required | [ApiBlockLvlSdt](../../ApiBlockLvlSdt/ApiBlockLvlSdt.md) |  | The content control. |
| start | Optional | number |  | With a selection traversal of a partly selected content control, the index of the first selected element of the content control (a paragraph, a table, a block content control); undefined when the whole content control is traversed. |
| end | Optional | number |  | With a selection traversal of a partly selected content control, the index of the last selected element of the content control, inclusive; undefined when the whole content control is traversed. |

## Returns

boolean

## Example

Count the paragraphs inside and outside block content controls with a document visitor.

```javascript editor-docx
// The BlockLevelSdt and BlockLevelSdtEnd hooks enclose the content of a content control.

// Add a plain paragraph and a content control with two paragraphs, then write both counts into a new paragraph.

const doc = Api.GetDocument();
doc.GetElement(0).AddText("A plain paragraph.");
const contentControl = Api.CreateBlockLvlSdt();
contentControl.GetContent().GetElement(0).AddText("The first paragraph in the content control.");
const second = Api.CreateParagraph();
second.AddText("The second paragraph in the content control.");
contentControl.GetContent().Push(second);
doc.Push(contentControl);

let depth = 0;
let inside = 0;
let outside = 0;
const visitor = doc.GetDocumentVisitor();
visitor.BlockLevelSdt = function () {
	depth += 1;
	return false;
};
visitor.BlockLevelSdtEnd = function () {
	depth -= 1;
};
visitor.Paragraph = function () {
	if (depth > 0)
		inside += 1;
	else
		outside += 1;
	return true;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Paragraphs inside content controls: " + inside + ", outside: " + outside);
doc.Push(result);
```
