# onChangeToolbarDisableReasons

当禁用编辑器工具栏的原因列表发生更改时调用的函数。

## 参数

| **名称** | **数据类型** | **描述** |
| --------- | ------------- | ----------- |
| reasons | string[] | 编辑器工具栏被禁用的原因。空数组表示编辑器工具栏未被禁用。 |

## 示例

仅在与服务器的连接断开时禁用插件工具栏按钮。

```javascript
// Keep the plugin toolbar button available while the editor toolbar is disabled for other reasons.

// Let the plugin disable its toolbar button only on reconnecting, while the editor still disables it when the document is loading or being refreshed, or the About panel is open.

window.Asc.plugin.init = function() {
    let tab = new Asc.ButtonToolbar(null);
    tab.text = "My plugin";

    let button = new Asc.ButtonToolbar(tab);
    button.text = "Send";
    button.ignoreDisabledToolbar = true;
    button.attachOnClick(function() {
        console.log("The data has been sent");
    });

    Asc.Buttons.registerToolbarMenu();

    window.Asc.plugin.attachEditorEvent("onChangeToolbarDisableReasons", function(reasons) {
        if (reasons.length > 0)
            console.log("The editor toolbar is disabled by: " + reasons.join(", "));

        button.disabled = reasons.includes("reconnect");
        Asc.Buttons.updateToolbarMenu(tab.id, tab.text, [button]);
    });
};
```
