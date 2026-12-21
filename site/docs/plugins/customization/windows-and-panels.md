---
sidebar_position: -4
---

# Windows and panels

Plugins can be represented as modal windows or panels.

![Modal window](/assets/images/plugins/plugin-window.png#gh-light-mode-only)![Modal window](/assets/images/plugins/plugin-window.dark.png#gh-dark-mode-only)

![Plugin left panel](/assets/images/plugins/plugin-left-panel.png#gh-light-mode-only)![Plugin left panel](/assets/images/plugins/plugin-left-panel.dark.png#gh-dark-mode-only)

You can run multiple panel plugins at the same time. For each plugin, a separate button will appear on the left or right toolbar.

## Creating a window

To create a modal window / panel for the plugin:

1. In the [plugin code](../interacting-with-editors/overview/overview.md) file, specify the modal window / panel settings that are similar to [variations](../configuration/configuration.md#variations) in the plugin config.

   **Parameters**:

   | Name                   | Type       | Example                                                                                                              | Description                                                                                                                                                                                                                                                    |
   | ---------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | variations             | `object`   |                                                                                                                      | The modal window / panel settings.                                                                                                                                                                                                                             |
   | variations.url         | `string`   | "settings.html"                                                                                                      | The modal window / panel entry point, i.e. an HTML file which connects the `plugin.js` file (the base file needed for work with plugins) and launches the plugin code. See the [index.html](../configuration/entry-point.md) section for the detailed information. |
   | variations.description | `string`   | "Description"                                                                                                        | The description for the modal window / panel.                                                                                                                                                                                                                  |
   | variations.type        | `string`   | "window"                                                                                                             | The plugin [type](../configuration/configuration.md#variationstype). Use the `"window"` value for modal windows, `"panel"` for left panels and `"panelRight"` for right panels.                                                                |
   | variations.EditorsSupport | `string[]` | ["word", "cell", "slide", "pdf"]                                                                                  | The editors in which the modal window / panel is shown: `"word"` (also for forms), `"cell"`, `"slide"` and `"pdf"`. If the current editor is not in the list, the window / panel is not shown.                                                              |
   | variations.size        | `number[]` | [343, 122]                                                                                                           | The modal window size. This parameter is used only for modal windows.                                                                                                                                                                                          |
   | variations.buttons     | `Button[]` | [\{ "text": "Cancel", "primary": false, "isViewer": false, "textLocale": \{ "fr": "Annuler", "es": "Cancelar" \} \}] | The list of skinnable plugin buttons used in the modal windows. This parameter is used only for modal windows.                                                                                                                                                 |
   | variations.isActivated | `boolean`  | false                                                                                                                | Specifies whether the created panel will be collapsed (`false`) or expanded (`true`). The default value is `true`. This parameter is only available since version 8.3 and if the `variations.type` parameter is "panel" or "panelRight".                 |

   **Example**:

   ```ts
   function getFullUrl(name) {
     const location = window.location;
     const start = location.pathname.lastIndexOf("/") + 1;
     const file = location.pathname.slice(start);
     return location.href.replace(file, name);
   }

   const variation = {
     url: getFullUrl("settings.html"),
     description: "Description",
     type: "window",
     EditorsSupport: ["word", "cell", "slide", "pdf"],
     size: [343, 122],
     buttons: [
       {
         text: "Save",
         primary: true,
         textLocale: {
           fr: "Enregistrer",
           es: "Guardar",
           de: "Speichern",
           cs: "Uložit",
           zh: "保存",
         },
       },
     ],
   };
   ```

2. Define a new plugin window / panel in the plugin code file:

   ```ts
   const newWindow = new window.Asc.PluginWindow();
   ```

3. Specify the window / panel appearance in the [index.html](../configuration/entry-point.md) file.

## Showing a window

To show the plugin modal window / panel in the editor, use the **show** method.

**Parameters**:

| Name      | Type        | Description                        |
| --------- | ----------- | ---------------------------------- |
| variation | `variation` | The modal window / panel settings. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
newWindow.show(variation);
```

You can also use the **ShowWindow** method of `window.Asc.plugin.executeMethod`, which the **show** method calls. Pass the ID of a `PluginWindow` object and add the `windowID` parameter with this ID to the window URL: **show** does it automatically, and without it the window page does not connect to the plugin.

**Parameters**:

| Name      | Type        | Description                        |
| --------- | ----------- | ---------------------------------- |
| frameId   | `string`    | The window ID (`newWindow.id`).    |
| variation | `variation` | The modal window / panel settings. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
const variation = {
  url: getFullUrl("modal.html") + "?windowID=" + newWindow.id,
  description: window.Asc.plugin.tr("Warning"),
  isVisual: true,
  isModal: true,
  EditorsSupport: ["word", "cell", "slide", "pdf"],
  size: [350, 100],
  buttons: [
    {
      text: window.Asc.plugin.tr("Yes"),
      primary: true,
    },
    {
      text: window.Asc.plugin.tr("No"),
      primary: false,
    },
  ],
};
window.Asc.plugin.executeMethod("ShowWindow", [newWindow.id, variation]);
```

## Activating a window

To activate (move forward) the plugin window / panel, use the **ActivateWindow** method of `window.Asc.plugin.executeMethod`.

**Parameters**:

| Name    | Type     | Description                                                 |
| ------- | -------- | ----------------------------------------------------------- |
| frameId | `string` | The window ID, or the plugin GUID to open the plugin panel. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
window.Asc.plugin.executeMethod("ActivateWindow", [newWindow.id]);
```

## Interacting with a window

### MouseMoveWindow

You can send an event to the plugin when the mouse button is moved inside the plugin iframe by using the **MouseMoveWindow** method of `window.Asc.plugin.executeMethod`.

**Parameters**:

| Name    | Type     | Description       |
| ------- | -------- | ----------------- |
| frameId | `string` | The window ID.    |
| x       | `number` | The X coordinate. |
| y       | `number` | The Y coordinate. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
window.Asc.plugin.executeMethod("MouseMoveWindow", [newWindow.id, 70, 40]);
```

### MouseUpWindow

You can send an event to the plugin when the mouse button is released inside the plugin iframe by using the **MouseUpWindow** method of `window.Asc.plugin.executeMethod`.

**Parameters**:

| Name    | Type     | Description       |
| ------- | -------- | ----------------- |
| frameId | `string` | The window ID.    |
| x       | `number` | The X coordinate. |
| y       | `number` | The Y coordinate. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
window.Asc.plugin.executeMethod("MouseUpWindow", [newWindow.id, 70, 40]);
```

### ResizeWindow

You can resize the plugin modal window by using the **ResizeWindow** method of `window.Asc.plugin.executeMethod`.

**Parameters**:

| Name    | Type       | Description                               |
| ------- | ---------- | ----------------------------------------- |
| frameId | `string`   | The window ID.                            |
| size    | `number[]` | The window size: [width, height].         |
| minSize | `number[]` | The window minimum size: [width, height]. |
| maxSize | `number[]` | The window maximum size: [width, height]. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
window.Asc.plugin.executeMethod("ResizeWindow", [newWindow.id, [500, 300], [392, 147], [800, 600]]);
```

### resizeWindow

You can also use the **resizeWindow** method to change the window size updating the minimum / maximum sizes.

**Parameters**:

| Name   | Type     | Description                |
| ------ | -------- | -------------------------- |
| width  | `number` | The window width.          |
| height | `number` | The window height.         |
| minW   | `number` | The window minimum width.  |
| minH   | `number` | The window minimum height. |
| maxW   | `number` | The window maximum width.  |
| maxH   | `number` | The window maximum height. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
window.Asc.plugin.init = () => {
  window.Asc.plugin.resizeWindow(392, 147, 392, 147, 392, 147);
};
```

### command

You can send a message to the modal window / panel by using the **command** method.

**Parameters**:

| Name        | Type     | Description                                                      |
| ----------- | -------- | ---------------------------------------------------------------- |
| messageName | `string` | The message name.                                                |
| data        | `string` | The message data (this data will be sent to the event callback). |

**Returns**: This method doesn't return any data.

**Example**:

```ts
newWindow.command("messageName", "data");
```

### sendToPlugin

You can send a message to the plugin from the modal window / panel by using the **sendToPlugin** method in the window / panel code.

**Parameters**:

| Name | Type     | Description     |
| ---- | -------- | --------------- |
| name | `string` | The event name. |
| data | `object` | The event data. |

**Returns**: `boolean`

**Example**:

```ts
Asc.plugin.sendToPlugin("onWindowMessage", {type: "onWindowReady"});
```

### SendToWindow

You can send a message to the plugin modal window / panel by using the **SendToWindow** method of `window.Asc.plugin.executeMethod`.

**Parameters**:

| Name     | Type     | Description     |
| -------- | -------- | --------------- |
| windowID | `string` | The window ID.  |
| name     | `string` | The event name. |
| data     | `object` | The event data. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
window.Asc.plugin.executeMethod("SendToWindow", [newWindow.id, "onWindowMessage", {config: oConfig}]);
```

### attachEditorEvent

You can subscribe to the messages from the plugin by using the **attachEditorEvent** method in the window / panel code.

**Parameters**:

| Name   | Type       | Description         |
| ------ | ---------- | ------------------- |
| id     | `string`   | The event name.     |
| action | `function` | The event listener. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
Asc.plugin.attachEditorEvent("messageName", (message) => {
  console.log(message);
});
```

## Closing a window

To close the plugin window / panel, use the **close** method.

**Returns**: This method doesn't return any data.

**Example**:

```ts
newWindow.close();
```

You can also use the **CloseWindow** method of `window.Asc.plugin.executeMethod`, which the **close** method calls.

**Parameters**:

| Name    | Type     | Description    |
| ------- | -------- | -------------- |
| frameId | `string` | The window ID. |

**Returns**: This method doesn't return any data.

**Example**:

```ts
window.Asc.plugin.executeMethod("CloseWindow", [newWindow.id]);
```

### Closing a window with its buttons

When the user clicks a window button or the × button in the window header, the editor calls the `window.Asc.plugin.button` function with the button index in `variation.buttons` (`-1` for the × button) and the window ID. If the plugin defines `window.Asc.plugin.button`, the × button only calls this function, and the window stays open until the plugin closes it. If the plugin does not define this function, the × button closes the plugin together with all its windows.

**Example**:

```ts
window.Asc.plugin.button = (id, windowId) => {
  if (windowId) {
    window.Asc.plugin.executeMethod("CloseWindow", [windowId]);
  }
};
```
