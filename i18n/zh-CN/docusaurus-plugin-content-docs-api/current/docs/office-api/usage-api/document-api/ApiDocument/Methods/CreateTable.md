# CreateTable

创建具有指定行数和列数的新表格。创建的表格为空，没有任何设置：没有样式、没有边框，也没有宽度。

## 语法

```javascript
expression.CreateTable(rows, cols);
```

`expression` - 表示 [ApiDocument](../ApiDocument.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| rows | 必需 | number |  | 行数。 |
| cols | 必需 | number |  | 列数。 |

## 返回值

[ApiTable](../../ApiTable/ApiTable.md)
