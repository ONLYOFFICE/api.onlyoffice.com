# GetType

返回底纹类型。

## 语法

```javascript
expression.GetType();
```

`expression` - 表示 [ApiShd](../ApiShd.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ShdType](../../Enumeration/ShdType.md)

## 示例

检索幻灯片中底纹对象的类型。

```javascript editor-pptx
// Check whether a shading fills the background before applying it on a slide.

// Shade a table cell and write the shading type into it.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const table = Api.CreateTable(2, 2);
const cell = table.GetRow(1).GetCell(0);
const shd = Api.CreateShd('clear', Api.Color('#E2EFDA'));
cell.SetShd(shd);
cell.AddText('Shading type = ' + shd.GetType());

slide.AddObject(table);
```
