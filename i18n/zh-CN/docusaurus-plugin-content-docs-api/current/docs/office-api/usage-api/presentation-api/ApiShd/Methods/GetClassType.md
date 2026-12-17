# GetClassType

返回 ApiShd 类的类型。

## 语法

```javascript
expression.GetClassType();
```

`expression` - 表示 [ApiShd](../ApiShd.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

"shd"

## 示例

检索幻灯片中底纹对象的类类型。

```javascript editor-pptx
// Confirm the type name of a shading object before applying it on a slide.

// Shade a table cell and write the class type of the shading into it.

const presentation = Api.GetPresentation();
const slide = presentation.GetSlideByIndex(0);
slide.RemoveAllObjects();

const table = Api.CreateTable(2, 2);
const cell = table.GetRow(1).GetCell(0);
const shd = Api.CreateShd('clear', Api.Color('#DDEBF7'));
cell.SetShd(shd);
cell.AddText('Class type = ' + shd.GetClassType());

slide.AddObject(table);
```
