# MoveCursorToElement

将光标移动到指定元素的开头或末尾。这与调用该元素的 MoveCursorToStart 或 MoveCursorToEnd 方法相同。

光标放置在元素内部：对于表格，放置在其第一个单元格的开头或最后一个单元格的末尾；对于内容控件，放置在控件内部。对于绘图，光标放置在其之前或之后。如果文档中有任何选择，该选择将被移除。该元素必须已附加到文档。

## 语法

```javascript
expression.MoveCursorToElement(element, isStart);
```

`expression` - 表示 [ApiDocument](../ApiDocument.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| element | 必需 | [DocumentElement](../../Enumeration/DocumentElement.md) \| [ParagraphContent](../../Enumeration/ParagraphContent.md) \| [ApiDocument](../../ApiDocument/ApiDocument.md) \| [ApiDocumentContent](../../ApiDocumentContent/ApiDocumentContent.md) \| [ApiTableRow](../../ApiTableRow/ApiTableRow.md) \| [ApiTableCell](../../ApiTableCell/ApiTableCell.md) \| [ApiDrawing](../../ApiDrawing/ApiDrawing.md) \| [ApiBookmark](../../ApiBookmark/ApiBookmark.md) \| [ApiComment](../../ApiComment/ApiComment.md) \| [ApiRange](../../ApiRange/ApiRange.md) |  | 要将光标移动到的元素。 |
| isStart | 可选 | boolean | true | 指定是将光标移动到元素的开头（**true**）还是末尾（**false**）。 |

## 返回值

boolean

## 示例

将光标移动到文档中任意受支持元素的开头或末尾。

```javascript editor-docx
// Pass a table, paragraph, run, content control, drawing, comment, bookmark or another element; the cursor moves to its start by default.

// Place the cursor at the end of a table and then at the start of a content control, entering text at each position.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("The cursor is moved to elements of different types.");
let table = Api.CreateTable(2, 2);
table.SetWidth("percent", 100);
table.SetStyle(doc.GetStyle("Bordered"));
doc.Push(table);
let blockLvlSdt = Api.CreateBlockLvlSdt();
blockLvlSdt.GetContent().GetElement(0).AddText("Text inside the content control.");
doc.Push(blockLvlSdt);
doc.MoveCursorToElement(table, false);
doc.EnterText("End of the table");
doc.MoveCursorToElement(blockLvlSdt);
doc.EnterText("Start of the content control. ");
```
