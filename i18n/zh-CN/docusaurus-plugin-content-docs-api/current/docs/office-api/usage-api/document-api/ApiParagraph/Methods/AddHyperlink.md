# AddHyperlink

向段落添加超链接。

## 语法

```javascript
expression.AddHyperlink(link, screenTipText, bookmarkName);
```

`expression` - 表示 [ApiParagraph](../ApiParagraph.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| link | 必需 | string |  | 链接地址。 |
| screenTipText | 可选 | string | "" | 屏幕提示文本。 |
| bookmarkName | 可选 | string |  | 书签名称 |

## 返回值

[ApiHyperlink](../../ApiHyperlink/ApiHyperlink.md) \| null \| undefined

## 示例

在文档的段落中插入可点击的超链接。

```javascript editor-docx
// How do I attach an external URL to text inside a paragraph in a document?

// Make a word or phrase navigate to a web page by embedding a link directly in paragraph content in a document.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
let run = Api.CreateRun();
run.AddText("Visit ONLYOFFICE for developers");
paragraph.AddElement(run);
paragraph.AddHyperlink("https://api.onlyoffice.com", "docbuilder");
```
