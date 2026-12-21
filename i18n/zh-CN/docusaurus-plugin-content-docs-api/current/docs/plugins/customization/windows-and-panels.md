---
sidebar_position: -3
---

# 窗口与面板

插件可以以模态窗口（modal window）或面板（panel）的形式展示。

![模态窗口](/assets/images/plugins/plugin-window.png#gh-light-mode-only)![模态窗口](/assets/images/plugins/plugin-window.dark.png#gh-dark-mode-only)

![插件左侧面板](/assets/images/plugins/plugin-left-panel.png#gh-light-mode-only)![插件左侧面板](/assets/images/plugins/plugin-left-panel.dark.png#gh-dark-mode-only)

可以同时运行多个面板插件。每个插件将在左侧或右侧工具栏显示为一个独立按钮。

## 创建窗口 {#creating-a-window}

要为插件创建模态窗口或面板：

1. 在[插件代码](../interacting-with-editors/overview/overview.md)文件中，指定类似于插件配置中 [variations](../configuration/configuration.md#variations) 的模态窗口 / 面板设置。

   **参数说明**：

   | 名称                     | 类型            | 示例                                                                                                            | 描述                                                                                                                                                                                                                                                               |
   | ------------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | variations             | `object`        |                                                                                                                    | 设置                                                                                                                                                                                                                                        |
   | variations.url         | `string`        | "settings.html"                                                                                                    | 模态窗口 / 面板的入口文件，即连接 `plugin.js` 文件（用于插件运行的基础文件）并启动插件代码的 HTML 页面。详见 [index.html](../configuration/entry-point.md)。 |
   | variations.description | `string`        | "Description"                                                                                                      | 模态窗口 / 面板的描述文本。                                                                                                                                                                                                                            |
   | variations.type        | `string`        | "window"                                                                                                           | 插件的 [type](../configuration/configuration.md#variationstype)。使用 `"window"` 调取模态窗口，`"panel"` 调取左侧面板，`"panelRight"` 调取右侧面板。                                                                                     |
   | variations.EditorsSupport | `string[]`   | ["word", "cell", "slide", "pdf"]                                                                                   | 显示模态窗口 / 面板的编辑器：`"word"`（也用于表单）、`"cell"`、`"slide"` 和 `"pdf"`。如果当前编辑器不在列表中，则不显示窗口 / 面板。 |
   | variations.size        | `number[]`      | [343, 122]                                                                                                         | 模态窗口的尺寸。该参数仅适用于模态窗口。                                                                                                                                                                                                     |
   | variations.buttons     | `Button[]`      | [\{ "text": "Cancel", "primary": false, "isViewer": false, "textLocale": \{ "fr": "Annuler", "es": "Cancelar" \} \}] | 模态窗口中可皮肤化的插件按钮列表。该参数仅适用于模态窗                                                                                                                                                            |
   | variations.isActivated | `boolean`       | false                                                                                                              | 指定创建的面板是否默认为折叠（`false`）或展开（`true`）。默认值为 `true`。仅当 `variations.type` 为 `"panel"` 或 `"panelRight"`，并且插件版本为 8.3 及以上时该参数才有效。                        |

   **示例**：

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

2. 在插件代码文件中定义一个新的插件窗口 / 面板：

   ```ts
   const newWindow = new window.Asc.PluginWindow();
   ```

3. 在 [index.html](../configuration/entry-point.md) 文件中指定窗口 / 面板的外观。

## 显示窗口 {#showing-a-window}

要在编辑器中显示插件的模态窗口 / 面板，请使用 **show** 方法。

**参数说明**：

| 名称          | 类型        | 描述            |
| ----------- | --------- | ------------- |
| variation | `variation` | 模态窗口 / 面板设置。 |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
newWindow.show(variation);
```

你也可以使用 `window.Asc.plugin.executeMethod` 的 **ShowWindow** 方法，**show** 方法内部调用的就是它。请传入 `PluginWindow` 对象的 ID，并在窗口 URL 中添加值为该 ID 的 `windowID` 参数：**show** 会自动完成这一步，缺少该参数时窗口页面无法与插件建立连接。

**参数说明**：

| 名称          | 类型        | 描述            |
| ----------- | --------- | ------------- |
| frameId     | `string`    | 窗口 ID（`newWindow.id`）。 |
| variation   | `variation` | 模态窗口 / 面板设置。 |

**返回值**：该方法不返回任何数据。

**示例**：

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

## 激活窗口 {#activating-a-window}

要激活（前置）插件窗口 / 面板，请使用 window.Asc.plugin.executeMethod 的 **ActivateWindow** 方法。

**参数说明**：

| 名称        | 类型     | 描述     |
| --------- | ------ | ------ |
| frameId   | `string` | 窗口 ID，或用于打开插件面板的插件 GUID。 |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
window.Asc.plugin.executeMethod("ActivateWindow", [newWindow.id]);
```

## 与窗口进行交互 {#interacting-with-a-window}

### MouseMoveWindow

当鼠标在插件的 iframe 内移动时，可以使用 **MouseMoveWindow** 方法（来自`window.Asc.plugin.executeMethod`）向插件发送事件。

**参数说明**：

| 名称        | 类型     | 描述     |
| --------- | ------ | ------ |
| frameId   | `string` | 窗口 ID。 |
| x         | `number` | X 坐标。  |
| y         | `number` | Y 坐标。  |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
window.Asc.plugin.executeMethod("MouseMoveWindow", [newWindow.id, 70, 40]);
```

### MouseUpWindow

当鼠标按钮在插件的 iframe 内被松开时，可以使用 **MouseUpWindow** 方法（来自`window.Asc.plugin.executeMethod`）向插件发送事件。

**参数说明**：

| 名称        | 类型     | 描述     |
| --------- | ------ | ------ |
| frameId   | `string` | 窗口 ID。 |
| x         | `number` | X 坐标。  |
| y         | `number` | Y 坐标。  |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
window.Asc.plugin.executeMethod("MouseUpWindow", [newWindow.id, 70, 40]);
```

### ResizeWindow

你可以通过调用 `window.Asc.plugin.executeMethod` 的 **ResizeWindow** 方法来调整插件模态窗口的大小。

**参数说明**：

| 名称        | 类型     | 描述       |
| --------- | ------ | -------- |
| frameId   | `string` | 窗口 ID  |
| size      | `number[]` | 窗口大小：[宽度, 高度]   |
| minSize   | `number[]` | 窗口最小大小：[宽度, 高度] |
| maxSize   | `number[]` | 窗口最大大小：[宽度, 高度] |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
window.Asc.plugin.executeMethod("ResizeWindow", [newWindow.id, [500, 300], [392, 147], [800, 600]]);
```

### resizeWindow

你也可以使用 **resizeWindow** 方法来更改窗口大小，同时更新最小/最大尺寸。

**参数说明**：

| 名称       | 类型     | 描述     |
| -------- | ------ | ------ |
| width    | `number` | 窗口宽度   |
| height   | `number` | 窗口高度   |
| minW     | `number` | 窗口最小宽度 |
| minH     | `number` | 窗口最小高度 |
| maxW     | `number` | 窗口最大宽度 |
| maxH     | `number` | 窗口最大高度 |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
window.Asc.plugin.init = () => {
  window.Asc.plugin.resizeWindow(392, 147, 392, 147, 392, 147);
};
```

### command

你可以通过使用 **command** 方法向模态窗口或面板发送消息。 

**参数说明**：

| 名称            | 类型     | 描述                 |
| ------------- | ------ | ------------------ |
| messageName | `string` | 消息名称               |
| data        | `string` | 消息数据（该数据将发送到事件回调中） |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
newWindow.command("messageName", "data");
```

### sendToPlugin

你可以在模态窗口或面板的代码中使用 **sendToPlugin** 方法向插件发送消息。 

**参数说明**：

| 名称     | 类型     | 描述   |
| ------ | ------ | ---- |
| name   | `string` | 事件名称 |
| data   | `object` | 事件数据 |

**返回值**：`boolean`

**示例**：

```ts
Asc.plugin.sendToPlugin("onWindowMessage", {type: "onWindowReady"});
```

### SendToWindow

你可以通过调用 `window.Asc.plugin.executeMethod` 的 **SendToWindow** 方法向插件模态窗口或面板发送消息。

**参数说明**：

| 名称         | 类型     | 描述      |
| ---------- | ------ | ------- |
| windowID | `string` | 窗口 ID |
| name     | `string` | 事件名称    |
| data     | `object` | 事件数据    |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
window.Asc.plugin.executeMethod("SendToWindow", [newWindow.id, "onWindowMessage", {config: oConfig}]);
```

### attachEditorEvent

你可以在窗口或面板的代码中使用 **attachEditorEvent** 方法订阅来自插件的消息。

**参数说明**：

| 名称       | 类型       | 描述     |
| -------- | -------- | ------ |
| id     | `string`   | 事件名称   |
| action | `function` | 事件监听函数 |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
Asc.plugin.attachEditorEvent("messageName", (message) => {
  console.log(message);
});
```

## 关闭窗口 {#closing-a-window}

要关闭插件窗口或面板，请使用 **close** 方法。

**返回值**：该方法不返回任何数据。

**示例**：

```ts
newWindow.close();
```

您也可以使用 `window.Asc.plugin.executeMethod` 的 **CloseWindow** 方法，**close** 方法会调用该方法。

**参数说明**：

| 名称        | 类型     | 描述      |
| --------- | ------ | ------- |
| frameId   | `string` | 窗口 ID |

**返回值**：该方法不返回任何数据。

**示例**：

```ts
window.Asc.plugin.executeMethod("CloseWindow", [newWindow.id]);
```

### 通过窗口按钮关闭窗口 {#closing-a-window-with-its-buttons}

当用户点击窗口按钮或窗口标题栏中的 × 按钮时，编辑器会调用 `window.Asc.plugin.button` 函数，并传入按钮在 `variation.buttons` 中的索引（× 按钮为 `-1`）和窗口 ID。如果插件定义了 `window.Asc.plugin.button`，× 按钮只会调用该函数，窗口会一直保持打开状态，直到插件将其关闭。如果插件未定义该函数，× 按钮将关闭插件及其所有窗口。

**示例**：

```ts
window.Asc.plugin.button = (id, windowId) => {
  if (windowId) {
    window.Asc.plugin.executeMethod("CloseWindow", [windowId]);
  }
};
```
