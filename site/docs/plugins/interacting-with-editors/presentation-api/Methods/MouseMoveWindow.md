# MouseMoveWindow

Sends an event to the plugin when the mouse button is moved inside the plugin iframe.

## Syntax

```javascript
expression.MouseMoveWindow(frameId, x, y);
```

`expression` - A variable that represents an [Api](../presentation-api.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| frameId | Required | string |  | The window ID. |
| x | Required | number |  | The X coordinate. |
| y | Required | number |  | The Y coordinate. |

## Returns

This method doesn't return any data.

## Example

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
