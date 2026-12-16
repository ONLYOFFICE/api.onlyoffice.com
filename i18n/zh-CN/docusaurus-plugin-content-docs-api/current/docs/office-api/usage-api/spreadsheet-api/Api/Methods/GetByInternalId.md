# GetByInternalId

通过内部 ID 返回对象。内部 ID 仅在当前编辑会话中有效：在电子表格打开期间保持不变，但不会保存到文件中，重新打开电子表格后可能会不同。

## 语法

```javascript
expression.GetByInternalId(id);
```

`expression` - 表示 [Api](../Api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | string |  | 对象的内部 ID。 |

## 返回值

[ApiDrawing](../../ApiDrawing/ApiDrawing.md) \| [ApiDocumentContent](../../ApiDocumentContent/ApiDocumentContent.md) \| [ApiParagraph](../../ApiParagraph/ApiParagraph.md) \| null

## 示例

通过内部 ID 查找形状并在电子表格中向其添加文本。

```javascript editor-xlsx
// Pass the ID returned by GetInternalId to get the same drawing object back in a spreadsheet.

// Find a shape by an internal ID that stays valid only while the spreadsheet is open.

const worksheet = Api.GetActiveSheet();
const fill = Api.CreateSolidFill(Api.RGB(89, 130, 190));
const stroke = Api.CreateStroke(0, Api.CreateNoFill());
const shape = worksheet.AddShape(
	'roundRect',
	Api.MillimetersToEmus(70), Api.MillimetersToEmus(20),
	fill, stroke,
	0, 0, 2, 0
);

const internalId = shape.GetInternalId();
const found = Api.GetByInternalId(internalId);

found.GetContent().GetElement(0).AddText('This shape was found by its internal ID.');
worksheet.GetRange('A1').SetValue('Found object class type: ' + found.GetClassType());
```
