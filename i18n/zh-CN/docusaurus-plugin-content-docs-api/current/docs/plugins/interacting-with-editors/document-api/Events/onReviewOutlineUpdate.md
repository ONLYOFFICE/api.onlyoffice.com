# onReviewOutlineUpdate

审阅修订和批注的公共列表更新时调用的函数。每次插件订阅此事件时，都会使用整个当前列表调用该函数：先是 "Clear" 更新，然后是 "Add" 更新。

## 参数

| **名称** | **数据类型** | **描述** |
| --------- | ------------- | ----------- |
| updates | [Event_ReviewOutlineUpdate](../Enumeration/Event_ReviewOutlineUpdate.md)[] | 必须按指定顺序应用的列表更新数组。 |

## 示例

在插件中使审阅修订和批注的统一列表保持最新。

```javascript
// The list consists of the paragraphs and tables with review changes or comments, and each update carries the full list of items of one element.

// Apply the updates in the received order: the first event after subscribing starts with the "Clear" update followed by the "Add" updates for the whole list.

let list = [];
window.Asc.plugin.attachEditorEvent("onReviewOutlineUpdate", function(updates) {
    for (let i = 0; i < updates.length; i++) {
        let update = updates[i];
        if ("Clear" === update.Type) {
            list = [];
        } else if ("Add" === update.Type) {
            list.splice(update.Index, 0, {id: update.ElementId, items: update.Items});
        } else if ("Remove" === update.Type) {
            list.splice(update.Index, 1);
        } else {
            let element = list.find(function(item) { return item.id === update.ElementId; });
            if (element)
                element.items = update.Items;
        }
    }

    let count = list.reduce(function(sum, element) { return sum + element.items.length; }, 0);
    console.log("Review changes and comments: " + count);
});
```
