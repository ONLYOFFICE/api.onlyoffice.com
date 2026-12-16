# InsertParagraph

Inserts a paragraph before or after the current paragraph.

Throws: Error if the current paragraph is not added to any document content.

## Syntax

```javascript
expression.InsertParagraph(paragraph, sPosition);
```

`expression` - A variable that represents an [ApiParagraph](../ApiParagraph.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| paragraph | Required | string \| [ApiParagraph](../../ApiParagraph/ApiParagraph.md) |  | The text of the new paragraph or the paragraph to insert. A new paragraph created from the text continues the current one: it gets the same paragraph and text properties. |
| sPosition | Optional | string | "after" | Where to insert the paragraph relative to the current one: "before" or "after". Any other value is treated as "after". |

## Returns

[ApiParagraph](../../ApiParagraph/ApiParagraph.md) \| null

## Example

Insert a new paragraph relative to an existing one in a document.

```javascript editor-docx
// How do I add a paragraph after another paragraph in a document?

// Place a second paragraph immediately after the first without pushing to the end in a document.

let doc = Api.GetDocument();
let paragraph1 = doc.GetElement(0);
paragraph1.AddText("This is just a sample text.");
let paragraph2 = Api.CreateParagraph();
paragraph2.AddText("This paragraph was inserted here.");
paragraph1.InsertParagraph(paragraph2, "after");
```
