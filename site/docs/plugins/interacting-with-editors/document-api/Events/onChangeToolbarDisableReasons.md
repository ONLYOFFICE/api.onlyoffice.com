# onChangeToolbarDisableReasons

The function called when the list of reasons for disabling the editor toolbar changes.

## Parameters

| **Name** | **Data type** | **Description** |
| --------- | ------------- | ----------- |
| reasons | string[] | The reasons why the editor toolbar is disabled. An empty array means that the editor toolbar is not disabled. Possible values: `not-loaded` - the document is still loading, `reconnect` - the connection to the server is lost and the editor is reconnecting, `refresh-file` - the document is being reloaded from the server, `disconnect` - editing has ended, for example, when the version history is opened or the editing session expires, `background-open` - the spreadsheet is still opening in the background, `show-about` - the About panel is open, `send-for-signing` - the document is being sent for signing, `unknown` - any other reason. The `not-loaded`, `refresh-file`, `background-open` and `show-about` reasons disable the plugin toolbar buttons even if their `ignoreDisabledToolbar` property is set. |

## Example

Disable the plugin toolbar button only when the connection to the server is lost.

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
