---
sidebar_position: -9
---

# 嵌入问题

## 如何将文档嵌入到网站？ {#how-to-embed-a-document-to-a-web-site}

编辑器有三种主要外观，针对不同用途进行了优化：

- **desktop**：针对桌面计算机浏览器中的显示进行了优化；
- **mobile**：针对移动设备浏览器中的显示进行了优化；
- **embedded**：针对将文档嵌入网页进行了优化。

外观通过 [`type`](../../usage-api/config/config.md#type) 参数设置。任何一种外观都可以放到网页中，因此请根据用户对文档的操作来选择：仅查看，还是也要编辑。

### 嵌入文档以供查看 {#embed-a-document-for-viewing}

**embedded** 类型会打开一个轻量级的只读页面，只显示主要控件。将 `type` 设置为 **embedded**：

``` ts
const config = {
  // ...
  type: "embedded",
};

const docEditor = new DocsAPI.DocEditor("placeholder", config);
```

embedded 类型始终以查看模式打开文档：[`editorConfig.mode`](../../usage-api/config/editor/editor.md#mode) 参数将被忽略，并且只使用[通用查看器](../../get-started/how-it-works/viewing.md#live-viewer-vs-common-viewer)。唯一的例外是 PDF 文件：如果授予了 [`document.permissions.fillForms`](../../usage-api/config/document/permissions.md#fillforms) 权限，并且 `editorConfig.mode` 不是 `"view"`，文件将以表单填写模式打开。

### 嵌入编辑器以供编辑 {#embed-an-editor-for-editing}

要让用户在您的网页中编辑文档，请保留默认的 `desktop` 类型（或为移动浏览器使用 `mobile`），将 `editorConfig.mode` 设置为 `"edit"`，并使用 `width` 和 `height` 参数让编辑器适应其容器：

``` ts
const config = {
  // ...
  type: "desktop",
  width: "100%",
  height: "600px",
  editorConfig: {
    // ...
    mode: "edit",
  },
};

const docEditor = new DocsAPI.DocEditor("placeholder", config);
```

如果要以只读模式显示完整的编辑器界面，请将 `editorConfig.mode` 设置为 `"view"`。与 embedded 类型不同，此方式支持[实时查看器](../../get-started/how-it-works/viewing.md)。

## 如何更改嵌入模式下按钮的行为？ {#how-to-change-the-behavior-of-the-buttons-in-the-embedded-mode}

嵌入模式只允许使用三个控制按钮显示文档：**下载**、**共享**和**嵌入**。您可以通过以下方式更改这些按钮的行为：

- `editorConfig.embedded.embedUrl` 是配置中 `type` 参数设置为 **embedded** 的文档的绝对 URL，其他用户可以使用该 URL 将其嵌入到自己的网站页面中。

- `editorConfig.embedded.saveUrl` 是 `document.permissions.download` 参数设置为 `true` 的文档的绝对 URL，其他用户可以根据文件类型以 DOCX、PPTX 或 XLSX 格式将其保存到自己的计算机上。

- `editorConfig.embedded.shareUrl` 是文档的绝对 URL，其他用户可以使用它与他人共享。

  ``` ts
  const config = {
    // ...
    editorConfig: {
      // ...
      embedded: {
        embedUrl: "https://example.com/embedded?doc=exampledocument1.docx",
        saveUrl: "https://example.com/download?doc=exampledocument1.docx",
        shareUrl: "https://example.com/view?doc=exampledocument1.docx",
      },
    },
  };

  const docEditor = new DocsAPI.DocEditor("placeholder", config);
  ```


要删除这些按钮中的任何一个，只需在配置文件中不要包含相应的参数。

:::note
如果您决定隐藏**下载**按钮（`editorConfig.embedded.saveUrl` 参数），请不要忘记将文档配置中的 `document.permissions.download` 参数设置为 `false` 以完全禁用下载文件的可能性。
:::

有关嵌入参数的更多信息，请参见[此页面](../../usage-api/config/editor/embedded.md)。
