# GetColor

返回底纹颜色。

## 语法

```javascript
expression.GetColor();
```

`expression` - 表示 [ApiShd](../ApiShd.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ApiColor](../../ApiColor/ApiColor.md) \| null \| undefined

## 示例

检索 PDF 中底纹对象的颜色。

```javascript editor-pdf
// Read back the color stored in a shading object in a PDF.

// Shade a table cell and write the shading color into it.

const doc = Api.GetDocument();
const page = doc.GetPage(0);

const table = Api.CreateTable(2, 2);
const cell = table.GetRow(1).GetCell(0);
const shd = Api.CreateShd('clear', Api.Color('#FCE4D6'));
cell.SetShd(shd);
cell.AddText('Shading color = ' + shd.GetColor().GetHex());

page.AddObject(table);
```
