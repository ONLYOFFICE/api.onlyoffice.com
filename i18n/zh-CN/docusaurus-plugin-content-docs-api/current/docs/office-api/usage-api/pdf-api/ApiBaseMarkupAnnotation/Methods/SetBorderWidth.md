# SetBorderWidth

设置批注边框宽度。

:::note
不适用于图章，图章没有边框宽度。
:::

继承自 [ApiBaseAnnotation.SetBorderWidth](../../ApiBaseAnnotation/Methods/SetBorderWidth.md)。

## 语法

```javascript
expression.SetBorderWidth(width);
```

`expression` - 表示 [ApiBaseMarkupAnnotation](../ApiBaseMarkupAnnotation.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| width | 必需 | [pt](../../Enumeration/pt.md) |  | 边框宽度，以磅为单位。必须大于或等于 0。 |

## 返回值

boolean

## 示例

更改 PDF 中注释边框的粗细。

```javascript editor-pdf
// How thick should an annotation border be in a PDF?

// Set the width of the border outline on an annotation object in a PDF.

let doc = Api.GetDocument();
let squareAnnot = Api.CreateSquareAnnot([10, 10, 160, 32]);
let page = doc.GetPage(0);
page.AddObject(squareAnnot);
squareAnnot.SetBorderWidth(2);
```
