# Delete

按名称删除自定义属性。

## 语法

```javascript
expression.Delete(name);
```

`expression` - 表示 [ApiCustomProperties](../ApiCustomProperties.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 自定义属性名称。 |

## 返回值

boolean

## 示例

按名称从文档中删除自定义属性。

```javascript editor-docx
// The other custom properties stay unchanged, and false is returned when no property has the given name.

// Add two custom properties, delete one of them and write the results into the document.

const doc = Api.GetDocument();
const customProps = doc.GetCustomProperties();
customProps.Add("Client", "ONLYOFFICE");
customProps.Add("Status", "Draft");

const isStatusDeleted = customProps.Delete("Status");
const isReviewerDeleted = customProps.Delete("Reviewer");

const paragraph = doc.GetElement(0);
paragraph.AddText("Status deleted: " + isStatusDeleted);
paragraph.AddText("\nReviewer deleted: " + isReviewerDeleted);
paragraph.AddText("\nStatus: " + customProps.Get("Status"));
paragraph.AddText("\nClient: " + customProps.Get("Client"));
```
