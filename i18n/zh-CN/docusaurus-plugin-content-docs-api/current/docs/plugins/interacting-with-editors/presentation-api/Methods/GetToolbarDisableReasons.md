# GetToolbarDisableReasons

返回编辑器工具栏被禁用的原因，与 onChangeToolbarDisableReasons 事件传递的相同。

## 语法

```javascript
expression.GetToolbarDisableReasons();
```

`expression` - 表示 [Api](../presentation-api.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string[]

## 示例

记录插件启动时编辑器工具栏被禁用的原因。

```javascript
// Find out whether the editor toolbar is already disabled at the moment the plugin starts.

// Request the current reasons once, later changes arrive with the onChangeToolbarDisableReasons event.

window.Asc.plugin.executeMethod("GetToolbarDisableReasons", [], function(reasons) {
    if (reasons.length > 0)
        console.log("The editor toolbar is disabled by: " + reasons.join(", "));
});
```
