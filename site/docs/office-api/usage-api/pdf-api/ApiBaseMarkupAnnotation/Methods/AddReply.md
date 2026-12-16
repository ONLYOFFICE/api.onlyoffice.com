# AddReply

Adds reply on this annot.

:::note
If this annotation is itself a reply, the new reply is added to the thread of its root annotation (the reply then refers to the root and is listed by the root's [ApiBaseAnnotation#GetReplies](../../ApiBaseAnnotation/Methods/GetReplies.md)).
:::

Inherited from [ApiBaseAnnotation.AddReply](../../ApiBaseAnnotation/Methods/AddReply.md).

## Syntax

```javascript
expression.AddReply(textAnnot);
```

`expression` - A variable that represents an [ApiBaseMarkupAnnotation](../ApiBaseMarkupAnnotation.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| textAnnot | Required | [ApiTextAnnotation](../../ApiTextAnnotation/ApiTextAnnotation.md) |  | The text annotation to use as a reply. |

## Returns

boolean

## Example

Add a response to an annotation in a PDF.

```javascript editor-pdf
// How can I reply to an annotation comment in a PDF?

// Attach a text response to an existing annotation in a PDF.

let doc = Api.GetDocument();
let squareAnnot = Api.CreateSquareAnnot([10, 10, 160, 32]);
squareAnnot.SetContents("Annot contents");
let page = doc.GetPage(0);
page.AddObject(squareAnnot);

let textAnnot = Api.CreateTextAnnot([10, 10, 20, 20]);
textAnnot.SetContents("Annot reply");
squareAnnot.AddReply(textAnnot);
```
