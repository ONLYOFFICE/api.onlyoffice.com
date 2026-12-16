# GetElementsCount

返回当前段落中的元素数量。

## 语法

```javascript
expression.GetElementsCount();
```

`expression` - 表示 [ApiParagraph](../ApiParagraph.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

number

## 示例

计算文档中段落内的元素数量。

```javascript editor-docx
// How do I count the elements that make up a paragraph in a document?

// Fill the first run, add a second one and display the resulting element count in a document.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
let firstRun = paragraph.GetElement(0);
firstRun.AddText("The first paragraph element. ");
firstRun.SetBold(true);
let secondRun = Api.CreateRun();
secondRun.AddText("The second paragraph element.");
secondRun.SetItalic(true);
paragraph.AddElement(secondRun);
let count = paragraph.GetElementsCount();
let report = Api.CreateParagraph();
report.AddText("Number of paragraph elements: " + count);
doc.Push(report);
```
