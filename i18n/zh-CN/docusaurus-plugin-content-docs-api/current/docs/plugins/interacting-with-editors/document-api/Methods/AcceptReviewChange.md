# AcceptReviewChange

接受指定的审阅修订。

## 语法

```javascript
expression.AcceptReviewChange(id);
```

`expression` - 表示 [Api](../document-api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| id | 必需 | string |  | 在 "onReviewOutlineUpdate" 事件中收到的审阅修订 ID。该 ID 在包含此审阅修订的段落或表格下次更新之前有效。 |

## 返回值

此方法不返回任何数据。

## 示例

按 ID 接受单个审阅修订。

```javascript
// Take the ID from the items of the onReviewOutlineUpdate event, the other review changes of the document stay untouched.

// A plugin subscribed to the onReviewOutlineUpdate event receives the update of the list after the change is accepted.

Editor.AcceptReviewChange("12");
```
