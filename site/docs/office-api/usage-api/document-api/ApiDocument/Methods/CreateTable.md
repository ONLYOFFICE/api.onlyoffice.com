# CreateTable

Creates a new table with a specified number of rows and columns. The table is created empty, without any settings: it has no style, no borders and no width.

## Syntax

```javascript
expression.CreateTable(rows, cols);
```

`expression` - A variable that represents an [ApiDocument](../ApiDocument.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| rows | Required | number |  | Number of rows. |
| cols | Required | number |  | Number of columns. |

## Returns

[ApiTable](../../ApiTable/ApiTable.md)
