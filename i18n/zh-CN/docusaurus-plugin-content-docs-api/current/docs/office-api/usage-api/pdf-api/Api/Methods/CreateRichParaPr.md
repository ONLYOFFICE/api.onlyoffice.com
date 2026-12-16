# CreateRichParaPr

创建空的富文本段落属性。

## 语法

```javascript
expression.CreateRichParaPr();
```

`expression` - 表示 [Api](../Api.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

[ApiRichParaPr](../../ApiRichParaPr/ApiRichParaPr.md)

## 示例

在 PDF 中格式化富文本注释中的文本对齐方式。

```javascript editor-pdf
// How do I set text properties like alignment in a PDF annotation?

// Create and apply paragraph formatting to text inside an annotation in a PDF.

let doc = Api.GetDocument();
let freeTextAnnot = Api.CreateFreeTextAnnot([160, 50, 360, 135]);
let page = doc.GetPage(0);
page.AddObject(freeTextAnnot);
freeTextAnnot.SetIntent("freeTextCallout");
freeTextAnnot.SetCallout([{x: 161, y: 51}, {x: 249, y: 125}, {x: 261, y: 125}]);
freeTextAnnot.SetRectDiff([100, 64, 0.5, 0.5]);

let richContent = freeTextAnnot.GetContent();
let para = richContent.GetElement(0);
para.AddText("Example text");

let paraPr = Api.CreateRichParaPr();
paraPr.SetJc("right");
para.SetParaPr(paraPr);
```
