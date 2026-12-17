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
