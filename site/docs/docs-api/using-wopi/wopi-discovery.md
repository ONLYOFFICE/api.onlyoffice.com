---
sidebar_position: -8
---

import APITable from '@site/src/components/APITable/APITable';

# WOPI discovery

[WOPI discovery](https://docs.microsoft.com/en-us/microsoft-365/cloud-storage-partner-program/online/discovery) is a process which helps the WOPI server discover a WOPI client by requesting the discovery XML from an online office. WOPI hosts use the discovery XML to specify how to interact with the online office. The requests are sent to the `https://documentserver/hosting/discovery` address where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. You can [register](https://www.onlyoffice.com/signup?from=api) a free ONLYOFFICE Cloud and use its public IP address or public DNS that can be found in the **Instances** section of the cloud console.

## WOPI discovery actions

The **action** element of the discovery XML provides the important characteristics of the online office. This element represents:

- available document operations in the online office,
- supported file formats (extensions).

### WOPI actions

<APITable>

| Name       | Description                                                                                                                                                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| view       | Renders a non-editable view of a document.                                                                                                                                                                                                        |
| edit       | Allows users to edit a document.                                                                                                                                                                                                                  |
| editnew    | Creates a new document using a blank file template appropriate to the file type and opens this file for editing in the online office.                                                                                                             |
| embedview  | Renders a non-editable view of a document that is optimized for embedding in a web page. This action is available starting from version 7.2.                                                                                                      |
| interactivepreview | Renders a read-only interactive preview of a document, for example in the SharePoint details pane. It uses the same URL as the *embedview* action. This action is available starting from version 10.0. |
| imagepreview | Returns the first page of a document as a JPEG image, for example for the document previews in SharePoint search results. This action is available starting from version 10.0.5. |
| convert    | Converts a document in a [binary format](./editing-binary-documents.md) (*doc, ppt, xls*) into a modern format (*docx, pptx, xlsx*) so that it can be edited in the online office. This action is available starting from version 7.3. |
| formsubmit | Opens *pdf* files in the form filling mode. Form filling requires write permission for the file; otherwise, the file is opened for viewing. This action is available starting from version 8.1.       |
| mobileView | Renders a non-editable view of a document that is optimized for viewing on mobile devices such as smartphones. This action is available starting from version 7.4.                                                                                |
| mobileEdit | Allows users to edit a document on mobile devices such as smartphones. This action is available starting from version 7.4.                                                                                                                        |

</APITable>

### Attributes

<APITable>

| Name     | Description                                                                      |
| -------- | -------------------------------------------------------------------------------- |
| newext   | The format of the file created by the *editnew* action if it differs from *ext*: *docx* for *dotx*, *xlsx* for *xltx*, *pptx* for *potx*. This attribute is available starting from version 9.4. |
| requires | The WOPI REST endpoints required to use the actions.                             |
| urlsrc   | The URL that you navigate to in order to invoke the action on a particular file. |

</APITable>

### Example

```xml
<action name="edit" ext="docx" requires="locks,update"
    urlsrc="https://word-edit.officeapps.live.com/we/wordeditorframe.aspx?
ui=en-us&amp;thm=1&amp;"/>
```

**Discovery query parameters** are the parameters that can be exposed by file storage in the *urlsrc* attribute to customize the editor behavior. For example, change a language, theme, or chat.

## WOPI standard

### Parameters

<APITable>

| Name       | Example                                                          | Description                                                                                                                                                                                                                                                |
| ---------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ui         | en-us                                                            | Indicates that the WOPI server includes the preferred UI language in the format described in [\[RFC1766\]](https://datatracker.ietf.org/doc/html/rfc1766.html).                                                                                            |
| rs         | en-us                                                            | Indicates that the WOPI server includes preferred data language in the format described in [\[RFC1766\]](https://datatracker.ietf.org/doc/html/rfc1766.html) for cases where the language can affect data calculation (in spreadsheet editor).             |
| thm        | 1                                                                | Indicates that the WOPI server includes a value to designate the theme used. The current values are *"1"* to indicate a light-colored theme and *"2"* to indicate a dark-colored theme.                                                                    |
| dchat      | 1                                                                | Indicates that the WOPI server includes the value *"1"* to load a view of the document that does not create or join a chat session.                                                                                                                        |
| embed      | true                                                             | Indicates that the output of the action will be embedded in a web page (**true**).                                                                                                                                                                         |
| wopisrc    | https\://\<host\_address>/ wopi/files/(file\_id)                 | Indicates that the WOPI server includes the [WOPISrc](./key-concepts.md#wopisrc) value. It tells the WOPI client what URL to call back to when running WOPI operations on a file. This parameter is required.                                     |
| favIconUrl | "/web-apps/apps/ documenteditor/main/ resources/img/favicon.ico" | Indicates that the WOPI server includes a URL to an appropriate favicon for all online office applications. Hosts should use this URL as the favicon for their host page, so that the appropriate application icon appears when the online office is used. |

</APITable>

## Nextcloud specific

### Parameters

| Name | Example | Description                                                                                                                                                                                                                                           |
| ---- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| lang | en-us   | Indicates that the Nextcloud WOPI server includes the document language in the format described in [\[RFC1766\]](https://datatracker.ietf.org/doc/html/rfc1766.html). This language is used when creating a new document with the **editnew** action. |

## Collabora specific

Please pay attention to the `discovery.xml` structure of the Collabora connectors. They open the editor via the MIME-type which is included in the `app` element of the following structure:

```xml
<app name="application/msword">
    <action default="true" ext="" name="edit" urlsrc="http://159.89.20.129:9980/loleaflet/ba528af/loleaflet.html?"/>
</app>
```

The `app` element like this:

```xml
<app name="Word" favIconUrl="http://localhost:8000/web-apps/apps/documenteditor/main/resources/img/favicon.ico">
```

is ignored by the Collabora connectors.
