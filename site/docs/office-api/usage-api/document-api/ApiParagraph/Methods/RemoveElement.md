# RemoveElement

Removes an element using the position specified.

:::note
If the element you remove is the last paragraph element (i.e. all the elements are removed from the paragraph), a new empty run is automatically created. If you want to add content to this run, use the [ApiParagraph#GetElement](../../ApiParagraph/Methods/GetElement.md) method.
:::

## Syntax

```javascript
expression.RemoveElement(nPos);
```

`expression` - A variable that represents an [ApiParagraph](../ApiParagraph.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| nPos | Required | number |  | The element position which we want to remove from the paragraph. |

## Returns

boolean

## Example

Remove a specific element from a paragraph by its position in a document.

```javascript editor-docx
// How do I delete one element at a given index from a paragraph in a document?

// Drop the third run from a paragraph while keeping all surrounding content in a document.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.RemoveAllElements();
let run = paragraph.GetElement(0);
run.AddText("This is the first paragraph element.");
run.AddLineBreak();
run = Api.CreateRun();
run.AddText("This is the second paragraph element.");
run.AddLineBreak();
paragraph.AddElement(run);
run = Api.CreateRun();
run.AddText("This is the third paragraph element (it will be removed from the paragraph and we will not see it).");
run.AddLineBreak();
paragraph.AddElement(run);
run = Api.CreateRun();
run.AddText("This is the fourth paragraph element - it became the third, because we removed the previous run from the paragraph.");
run.AddLineBreak();
paragraph.AddElement(run);
run = Api.CreateRun();
run.AddText("Please note that each line break is added inside its run, so it is not a separate paragraph element.");
paragraph.AddElement(run);
paragraph.RemoveElement(2);
```
