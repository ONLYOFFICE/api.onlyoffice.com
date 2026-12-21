# MouseMoveWindow

当鼠标按钮在插件 iframe 内移动时向插件发送事件。

## 语法

```javascript
expression.MouseMoveWindow(frameId, x, y);
```

`expression` - 表示 [Api](../presentation-api.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| frameId | 必需 | string |  | 窗口 ID。 |
| x | 必需 | number |  | X 坐标。 |
| y | 必需 | number |  | Y 坐标。 |

## 返回值

此方法不返回任何数据。

## 示例

```javascript
const newWindow = new window.Asc.PluginWindow();
newWindow.show({
    url : 'modal.html',
    description : window.Asc.plugin.tr('Warning'),
    isVisual : true,
    isModal : true,
    EditorsSupport : ['word', 'cell', 'slide', 'pdf'],
    size : [392, 147]
});
window.Asc.plugin.button = function (id, windowId) {
    if (windowId) {
        window.Asc.plugin.executeMethod ("CloseWindow", [windowId]);
    }
};
window.Asc.plugin.executeMethod ("MouseMoveWindow", [newWindow.id, 70, 40]);
```
