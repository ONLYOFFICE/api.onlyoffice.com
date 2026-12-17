# MoveToComment

将光标移动到指定的批注。

## 语法

```javascript
expression.MoveToComment(sId, isSelect);
```

`expression` - 表示 [Api](../document-api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| sId | 必需 | string |  | 批注 ID。 |
| isSelect | 可选 | boolean | false | 指定是选中批注文本（**true**）还是仅将光标移动到其开头（**false**）。 |

## 返回值

此方法不返回任何数据。

## 示例

```javascript
window.Asc.plugin.executeMethod ("MoveToComment", ["1_631"]);
```
