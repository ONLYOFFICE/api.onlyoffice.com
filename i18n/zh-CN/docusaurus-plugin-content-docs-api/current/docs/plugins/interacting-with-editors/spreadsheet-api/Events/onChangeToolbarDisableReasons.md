# onChangeToolbarDisableReasons

当禁用编辑器工具栏的原因列表发生更改时调用的函数。

## 参数

| **名称** | **数据类型** | **描述** |
| --------- | ------------- | ----------- |
| reasons | string[] | 编辑器工具栏被禁用的原因。空数组表示编辑器工具栏未被禁用。可能的值：`not-loaded`：文档仍在加载；`reconnect`：与服务器的连接已断开，编辑器正在重新连接；`refresh-file`：正在从服务器重新加载文档；`disconnect`：编辑已结束，例如打开了版本历史记录或编辑会话已过期；`background-open`：电子表格仍在后台打开；`show-about`：“关于”面板已打开；`send-for-signing`：正在发送文档以供签名；`unknown`：任何其他原因。`not-loaded`、`refresh-file`、`background-open` 和 `show-about` 原因会禁用插件工具栏按钮，即使已设置这些按钮的 `ignoreDisabledToolbar` 属性。 |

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
