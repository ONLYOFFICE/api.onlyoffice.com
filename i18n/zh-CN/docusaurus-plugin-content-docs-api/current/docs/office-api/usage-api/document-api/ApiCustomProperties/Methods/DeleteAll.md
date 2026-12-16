# DeleteAll

删除文档中的所有自定义属性。

## 语法

```javascript
expression.DeleteAll();
```

`expression` - 表示 [ApiCustomProperties](../ApiCustomProperties.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

删除文档中的所有自定义属性。

```javascript editor-docx
// The core document properties, such as the title, are not affected.

// Add three custom properties and a title, delete all custom properties and write the values before and after into the document.

const doc = Api.GetDocument();
const core = doc.GetCore();
const customProps = doc.GetCustomProperties();
core.SetTitle("Quarterly report");
customProps.Add("Client", "ONLYOFFICE");
customProps.Add("Pages", 12);
customProps.Add("Approved", true);

const paragraph = doc.GetElement(0);
paragraph.AddText("Before: " + customProps.Get("Client") + ", " + customProps.Get("Pages") + ", " + customProps.Get("Approved"));
customProps.DeleteAll();
paragraph.AddText("\nAfter: " + customProps.Get("Client") + ", " + customProps.Get("Pages") + ", " + customProps.Get("Approved"));
paragraph.AddText("\nTitle: " + core.GetTitle());
```
