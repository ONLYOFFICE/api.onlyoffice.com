# RunEnd

A hook called when the traversal leaves a text run.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.RunEnd(run, start, end);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| run | Required | [ApiRun](../../ApiRun/ApiRun.md) |  | The run. |
| start | Optional | number |  | With a selection traversal of a partly selected run, the position of the first selected run element (a character, a space, a tab, a line break, a drawing...); undefined when the whole run is traversed. |
| end | Optional | number |  | With a selection traversal of a partly selected run, the position after the last selected run element, exclusive; undefined when the whole run is traversed. |

## Returns

boolean

## Example

Find the longest text run of a document with a document visitor.

```javascript editor-docx
// The RunEnd hook is called after all the text of a run has been visited.

// Add a paragraph with three runs, measure the text of each one and make the longest run italic.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
const texts = ["Short. ", "This run has the longest text. ", "Medium run."];
for (let i = 0; i < texts.length; ++i) {
	const run = Api.CreateRun();
	run.AddText(texts[i]);
	paragraph.AddElement(run);
}

let length = 0;
let maxLength = -1;
let longest = null;
const visitor = doc.GetDocumentVisitor();
visitor.Run = function () {
	length = 0;
	return false;
};
visitor.Text = function (text) {
	length += text.length;
};
visitor.RunEnd = function (run) {
	if (length > maxLength) {
		maxLength = length;
		longest = run;
	}
};
visitor.Traverse();

longest.SetItalic(true);
```
