---
description: Integrate ONLYOFFICE Docs into WordPress for document editing and collaboration.
tags: ["Docs", "Integration", "Ready-to-use"]
sidebar_custom_props:
  icon: /assets/images/editor/connectors/wordpress.svg
---

# WordPress integration

This [plugin](https://github.com/ONLYOFFICE/onlyoffice-wordpress) enables users to edit and view office documents from [WordPress](https://wordpress.org/) pages on the site and admin panel using ONLYOFFICE Docs.

## Features

- Currently, the following document formats can be opened and edited with this plugin: DOCM, DOCX, DOTM, DOTX, POTM, POTX, PPSM, PPSX, PPTM, PPTX, XLSM, XLSX, XLTM, XLTX.
- The following formats are available for viewing only: CSV, DJVU, DOC, DOT, DPS, DPT, EPUB, ET, ETT, FB2, FODP, FODS, FODT, HTM, HTML, MHT, MHTML, ODP, ODS, ODT, OTP, OTS, OTT, OXPS, PDF, POT, PPS, PPT, RTF, STW, SXC, SXI, SXW, TXT, WPS, WPT, XLS, XLSB, XLT, XML, XPS.
- The plugin allows multiple users to collaborate in real time and to save back those changes to WordPress.

## Installing ONLYOFFICE Docs

You will need an instance of ONLYOFFICE Docs (Document Server) that is resolvable and connectable both from WordPress and any end clients. If that is not the case, use the official [ONLYOFFICE Docs documentation page](https://helpcenter.onlyoffice.com/docs/installation/community/linux/installing/install-ubuntu). ONLYOFFICE Docs must also be able to POST to WordPress directly.

The easiest way to start an instance of ONLYOFFICE Docs is to use [Docker](https://github.com/ONLYOFFICE/Docker-DocumentServer).

## Installing ONLYOFFICE Docs plugin for WordPress

To start using ONLYOFFICE Docs with WordPress, follow these steps:

1. Download the zipped plugin.
2. Navigate to the **Plugins** section in your WordPress administrative dashboard.
3. Click **Add New** at the top of the page.
4. Click **Upload Plugin** at the top of the page.
5. Click **Choose File** and select the downloaded zipped plugin.
6. Once the plugin is installed, click **Activate**.

Alternatively, you can clone the main branch (and then activate the plugin from the WordPress administrative dashboard as well):

```sh
cd wp-content/plugins
git clone https://github.com/ONLYOFFICE/onlyoffice-wordpress
```

## Configuring ONLYOFFICE Docs plugin for WordPress

Configure the plugin via the WordPress interface. Go to the **WordPress administrative dashboard**, open the **ONLYOFFICE Docs** section, and navigate to **Settings**. Specify the following parameters:

- **Document Editing Service address**. The URL of the installed ONLYOFFICE Docs.
- **Document server JWT secret key**. Starting from version 7.2, JWT is enabled by default and the secret key is generated automatically to restrict access to ONLYOFFICE Docs and for security reasons and data integrity. Specify your own secret key in the WordPress administrative configuration. In the ONLYOFFICE Docs [config file](../../additional-api/signature/signature.md), specify the same secret key and enable the validation.

## Using ONLYOFFICE Docs plugin for WordPress

The ONLYOFFICE Docs plugin allows WordPress users to open files for collaborative editing using ONLYOFFICE Docs (online document editors). In published posts, files are available to all WordPress site visitors (both authorized and unauthorized), either in the embedded editor or as a link that opens the file in the editor.

### Editing files uploaded to WordPress

All uploaded files from the **Media** section will appear on the **ONLYOFFICE Docs -> Files** page. This page is available to users who can upload files. The editor opens in a new tab by clicking on the file name. Users can co-edit the files that their WordPress role allows them to edit, and open other files for viewing. All the changes are saved in the same file.

### Creating a post

When creating a post, you can add the ONLYOFFICE Docs element (block) and then upload a new file or select one from the **Media Library**. The added file will be displayed as the ONLYOFFICE logo with the file name in the currently edited post. After the post is published (when you press the **Publish** or **Update** button), your WordPress site visitors will have access to this file. In the block settings, choose how it is displayed: **Embedded** shows the file on the page for viewing, and **Link** adds a link and an **Open in ONLYOFFICE** button that open the file in the editor.

## How it works

The ONLYOFFICE integration follows the API documented [here](../basic-concepts.md).

Download the ONLYOFFICE plugin for WordPress [here](https://github.com/ONLYOFFICE/onlyoffice-wordpress).
