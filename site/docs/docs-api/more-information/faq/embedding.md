---
sidebar_position: -9
---

# Embedding

## How to embed a document to a web site?

There are three main appearances of the editors, optimized for different use:

- **desktop**, which is optimized for display in desktop computer browsers;
- **mobile**, which is optimized for display in mobile device browsers;
- **embedded**, which is optimized for embedding documents into a website page.

The appearance is set with the [`type`](../../usage-api/config/config.md#type) parameter. Any of them can be placed on a web page, so choose it by what the users do with the document: only read it, or also edit it.

### Embed a document for viewing

The **embedded** type opens a lightweight view-only page with only the main controls. Set the `type` to **embedded**:

``` ts
const config = {
  // ...
  type: "embedded",
};

const docEditor = new DocsAPI.DocEditor("placeholder", config);
```

The embedded type always opens the document for viewing: the [`editorConfig.mode`](../../usage-api/config/editor/editor.md#mode) parameter is ignored, and only the [common viewer](../../get-started/how-it-works/viewing.md#live-viewer-vs-common-viewer) is used. The only exception is a PDF file: if the [`document.permissions.fillForms`](../../usage-api/config/document/permissions.md#fillforms) permission is granted and `editorConfig.mode` is not `"view"`, the file opens for form filling.

### Embed an editor for editing

To let users edit the document inside your web page, keep the default `desktop` type (or use `mobile` for mobile browsers), set `editorConfig.mode` to `"edit"`, and fit the editor into its container with the `width` and `height` parameters:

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

To show the full editor interface in view-only mode instead, set `editorConfig.mode` to `"view"`. Unlike the embedded type, it supports the [live viewer](../../get-started/how-it-works/viewing.md).

## How to change the behavior of the buttons in the embedded mode?

The embedded mode allows to display the document with only three control buttons: **Download**, **Share** and **Embed**. You can change the behavior of these buttons the following way:

- `editorConfig.embedded.embedUrl` is the absolute URL to the document with the `type` parameter set to **embedded** in the configuration, which can be used by other users to embed it into their own website page.

- `editorConfig.embedded.saveUrl` is the absolute URL to the document with the `document.permissions.download` parameter set to `true`, which can be saved by other users to their own computer in the DOCX, PPTX or XLSX format depending on the file type.

- `editorConfig.embedded.shareUrl` is the absolute URL to the document which can be used by other users to share it with others.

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


To remove any of these buttons simply do not include the corresponding parameter into the configuration file.

:::note
If you decide to hide the **Download** button (`editorConfig.embedded.saveUrl` parameter), please do not forget to also set the `document.permissions.download` parameter in the document configuration to `false` to completely disable the possibility to download the file.
:::

Further information about the embedding parameters can be found [at this page](../../usage-api/config/editor/embedded.md).
