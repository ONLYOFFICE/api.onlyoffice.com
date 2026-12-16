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

按名称从电子表格中删除自定义属性。

```javascript editor-xlsx
// The other custom properties stay unchanged, and false is returned when no property has the given name.

// Add two custom properties, delete one of them and write the results into the sheet cells.

const worksheet = Api.GetActiveSheet();
const customProps = Api.GetCustomProperties();
customProps.Add("Client", "ONLYOFFICE");
customProps.Add("Status", "Draft");

const isStatusDeleted = customProps.Delete("Status");
const isReviewerDeleted = customProps.Delete("Reviewer");

worksheet.GetRange("A1").SetValue("Status deleted: " + isStatusDeleted);
worksheet.GetRange("A2").SetValue("Reviewer deleted: " + isReviewerDeleted);
worksheet.GetRange("A3").SetValue("Status: " + customProps.Get("Status"));
worksheet.GetRange("A4").SetValue("Client: " + customProps.Get("Client"));
```
