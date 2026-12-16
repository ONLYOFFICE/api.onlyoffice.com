# ResolveComments

解决指定的批注。

## 语法

```javascript
expression.ResolveComments(ids);
```

`expression` - 表示 [Api](../document-api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| ids | 必需 | string[] |  | 包含指定批注 ID 的数组。 |

## 返回值

此方法不返回任何数据。

## 示例

将具有指定 ID 的批注标记为已解决。

```javascript
// Comments that are already resolved or cannot be edited by the current user are skipped.

// The onChangeCommentData event is sent for each resolved comment.

Editor.ResolveComments(["1_631", "1_632"]);
```
