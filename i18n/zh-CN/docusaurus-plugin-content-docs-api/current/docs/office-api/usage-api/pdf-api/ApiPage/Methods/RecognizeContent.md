# RecognizeContent

识别页面上的内容并返回已识别对象的数组。

## 语法

```javascript
expression.RecognizeContent(sMode);
```

`expression` - 表示 [ApiPage](../ApiPage.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| sMode | 可选 | "block" \| "paragraph" | "block" | "block" 将每个文本块（一栏、一个文本框）放入一个形状中，"paragraph" 将每个段落放入其自己的形状中。自 10.0.5 版本起。 |

## 返回值

[Drawing](../../Enumeration/Drawing.md)[]

## 示例

检测并识别 PDF 页面上的形状和元素。

```javascript editor-pdf
// Useful for finding what objects are drawn on a page in a PDF.

// Extract recognized elements from a page to work with them in a PDF.

const doc = Api.GetDocument();
doc.AddPage(0);
const page = doc.GetPage(0);

let drawings = page.RecognizeContent();
if (drawings.length > 0) {
	drawings[0].Select();
}
```
