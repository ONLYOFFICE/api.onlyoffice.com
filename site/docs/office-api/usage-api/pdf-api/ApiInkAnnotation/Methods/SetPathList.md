# SetPathList

Sets ink path list.

## Syntax

```javascript
expression.SetPathList(inkPaths);
```

`expression` - A variable that represents an [ApiInkAnnotation](../ApiInkAnnotation.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| inkPaths | Required | [PathList](../../Enumeration/PathList.md) |  | ink path list |

## Returns

boolean

## Example

Set the path list of an ink annotation in a PDF.

```javascript editor-pdf
// Useful for changing the lines that make up an ink drawing in a PDF.

// Replace the path coordinates for an ink annotation in a PDF.

let doc = Api.GetDocument();
let inkPaths = [[{x: 20, y: 28}, {x: 55, y: 14}, {x: 90, y: 28}, {x: 125, y: 14}, {x: 150, y: 28}]];
let inkAnnot = Api.CreateInkAnnot([10, 10, 160, 32], inkPaths);
inkAnnot.SetBorderColor(Api.RGB(255, 0, 0));
inkAnnot.SetPathList([[{x: 10, y: 10}, {x: 50, y: 50}]]);
let page = doc.GetPage(0);
page.AddObject(inkAnnot);
console.log("We set path list to ink annot");
```
