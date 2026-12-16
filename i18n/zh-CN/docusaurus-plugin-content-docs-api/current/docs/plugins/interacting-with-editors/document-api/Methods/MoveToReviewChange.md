# MoveToReviewChange

将光标移动到指定的审阅修订。

## 语法

```javascript
expression.MoveToReviewChange(id, isSelect);
```

`expression` - 表示 [Api](../document-api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | string |  | 在 "onReviewOutlineUpdate" 事件中收到的审阅修订 ID。该 ID 在包含此审阅修订的段落或表格下次更新之前有效。 |
| isSelect | 可选 | boolean | false | 指定是选中审阅修订（**true**）还是仅将光标移动到其开头（**false**）。 |

## 返回值

此方法不返回任何数据。

## 示例

选择具有指定 ID 的审阅修订并将光标移动到该修订。

```javascript
// Take the ID from the items of the onReviewOutlineUpdate event, it is valid until the next update of the paragraph or table with this change.

// Nothing happens if the review change with this ID no longer exists.

Editor.MoveToReviewChange("12", true);
```
