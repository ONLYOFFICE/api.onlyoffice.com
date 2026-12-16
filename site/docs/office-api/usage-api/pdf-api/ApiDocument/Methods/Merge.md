# Merge

Merges pdf files and images to current document in specified position. An image becomes a page of its size: the size is taken from the loaded image, or updated after it has been loaded.

## Syntax

```javascript
expression.Merge(position, deleteCount, files);
```

`expression` - A variable that represents an [ApiDocument](../ApiDocument.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| position | Optional | number |  | page index to merge files (paste to end if omitted) |
| deleteCount | Optional | number | 0 | number of existing pages to replace starting at position, limited to the remaining pages |
| files | Optional | ([PdfFile](../../PdfFile/PdfFile.md) \| [Base64](../../Enumeration/Base64.md) \| string)[] |  | pdf files (PdfFile or Base64) and images (internet URL, Base64 encoded image starting with "data:image/" or local path(native/desktop)) |

## Returns

boolean
