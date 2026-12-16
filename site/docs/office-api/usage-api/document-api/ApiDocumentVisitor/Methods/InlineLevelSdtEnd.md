# InlineLevelSdtEnd

A hook called when the traversal leaves an inline content control.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.InlineLevelSdtEnd(contentControl, start, end);
```

`expression` - A variable that represents an [ApiDocumentVisitor](../ApiDocumentVisitor.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| contentControl | Required | [ApiInlineLvlSdt](../../ApiInlineLvlSdt/ApiInlineLvlSdt.md) |  | The content control. |
| start | Optional | number |  | With a selection traversal of a partly selected content control, the index of the first selected element inside the content control (a run, a hyperlink...); undefined when the whole content control is traversed. |
| end | Optional | number |  | With a selection traversal of a partly selected content control, the index of the last selected element inside the content control, inclusive; undefined when the whole content control is traversed. |

## Returns

boolean

## Example

Collect the text of each inline content control with a document visitor.

```javascript editor-docx
// The InlineLevelSdtEnd hook is called after all the text inside an inline content control has been visited.

// Add two inline content controls and write the tag and text of each one into a new paragraph.

const doc = Api.GetDocument();
const paragraph = doc.GetElement(0);
paragraph.AddText("Invoice for ");
const customer = Api.CreateInlineLvlSdt();
customer.SetTag("customer");
customer.AddText("ONLYOFFICE");
paragraph.AddInlineLvlSdt(customer);
paragraph.AddText(", total ");
const total = Api.CreateInlineLvlSdt();
total.SetTag("total");
total.AddText("$250");
paragraph.AddInlineLvlSdt(total);

const entries = [];
let text = "";
const visitor = doc.GetDocumentVisitor();
visitor.InlineLevelSdt = function () {
	text = "";
	return false;
};
visitor.Text = function (piece) {
	text += piece;
};
visitor.InlineLevelSdtEnd = function (contentControl) {
	entries.push(contentControl.GetTag() + " = " + text);
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText(entries.join("; "));
doc.Push(result);
```
