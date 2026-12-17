# GetInternalId

返回当前表格单元格的内部 ID。内部 ID 仅在当前编辑会话中有效：在演示文稿打开期间保持不变，但不会保存到文件中，重新打开演示文稿后可能会不同。

## 语法

```javascript
expression.GetInternalId();
```

`expression` - 表示 [ApiTableCell](../ApiTableCell.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

获取演示文稿中表格单元格的内部标识符。

```javascript editor-pptx
// Identify a specific table cell by the ID that the editor assigns to it in a presentation.

// Display the internal ID of the first table cell, which stays valid only while the presentation is open.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);

const table = Api.CreateTable(2, 4);
const row = table.GetRow(0);
const cell = row.GetCell(0);
const content = cell.GetContent();
const paragraph = Api.CreateParagraph();
const internalId = cell.GetInternalId();
paragraph.AddText("Cell internal ID: " + internalId);
content.Push(paragraph);

slide.RemoveAllObjects();
slide.AddObject(table);
```
