# Run

A hook called when the traversal enters a text run. A run that contains only the paragraph mark is skipped.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.Run(run, start, end);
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

Highlight the bold runs of a document with a document visitor.

```javascript editor-docx
// The Run hook receives each text run with its formatting, and returning true skips the text of the run.

// Add a paragraph with regular and bold runs and highlight the bold ones in yellow.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
paragraph.AddText("Submit the report ");
const deadline = Api.CreateRun();
deadline.AddText("before Friday");
deadline.SetBold(true);
paragraph.AddElement(deadline);
const rest = Api.CreateRun();
rest.AddText(" and send a copy to the team.");
paragraph.AddElement(rest);

const visitor = doc.GetDocumentVisitor();
visitor.Run = function (run) {
	if (run.GetTextPr().GetBold())
		run.SetHighlight("yellow");
	return true;
};
visitor.Traverse();
```
