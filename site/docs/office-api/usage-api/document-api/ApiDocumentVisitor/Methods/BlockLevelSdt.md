# BlockLevelSdt

A hook called when the traversal enters a block content control.

:::note
This functionality is available in paid ONLYOFFICE Docs editions.
:::

## Syntax

```javascript
expression.BlockLevelSdt(contentControl, start, end);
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

List the tags of the block content controls in a document with a document visitor.

```javascript editor-docx
// The BlockLevelSdt hook receives each block content control, and returning true skips its content.

// Add two tagged content controls and write their tags into a new paragraph.

const doc = Api.GetDocument();
const address = Api.CreateBlockLvlSdt();
address.SetTag("address");
address.GetContent().GetElement(0).AddText("Company address");
doc.Push(address);
const phone = Api.CreateBlockLvlSdt();
phone.SetTag("phone");
phone.GetContent().GetElement(0).AddText("Phone number");
doc.Push(phone);

const tags = [];
const visitor = doc.GetDocumentVisitor();
visitor.BlockLevelSdt = function (contentControl) {
	tags.push(contentControl.GetTag());
	return true;
};
visitor.Traverse();

const result = Api.CreateParagraph();
result.AddText("Content control tags: " + tags.join(", "));
doc.Push(result);
```
