---
sidebar_position: -3
---

# Conversion API

In order to convert different file formats in the online office, the POST request should be used. These requests are sent to the `/hosting/convert-to/<format>` endpoint. The `/cool/convert-to/<format>` and `/lool/convert-to/<format>` endpoints are aliases of it, kept for the clients that use the Collabora path, such as Nextcloud. Before version 10.0.5, only these two endpoints are available. Starting from version 10.0.5, the conversion requests are accepted only from the addresses in the `wopi.convertTo.allowedAddresses` [server setting](../get-started/configuration/server-config/server-config.md#wopi), which are private networks by default. Other requests get the 403 error.

## Request parameters and their description

| Parameter        | Type    | Presence | Description                                                                                                                             |
| ---------------- | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| format           | string  | required | The output file format. It is passed in the endpoint path or as a form field.                                                          |
| PDFVer           | string  | optional | The PDF/A version of the output file: **PDF/A-1a** or **PDF/A-2a**. Other PDF/A versions are replaced with the closest supported one. Before version 10.0.5, only PDF/A-2a is supported. |
| FullSheetPreview | boolean | optional | Whether the full sheet previews will be available or not.                                                                          |
| file             | object  | required | A file to convert, sent as a multipart form field with any name, for example `data`.                                                   |
| lang             | string  | optional | The default format language. It is used for the date type cells. If the language is specified, it determines the display/output format. It is passed as a form field, for example `lang=en-US`. |
| Password         | string  | optional | A password for the protected document. Available from version 8.2.                                                                      |
| PasswordToOpen   | string  | optional | A password to open the protected document. Available from version 8.2.                                                                  |

## Examples of requests

### Sample of conversion request

```sh
curl -F "data=@sample.txt" https://documentserver/hosting/convert-to/docx > result.docx
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. For the versions before 10.0.5, use the `/cool/convert-to` endpoint instead.

### Sample of conversion request in the HTML format

```html
<form action="https://documentserver/hosting/convert-to/docx" enctype="multipart/form-data" method="post">
    File: <input type="file" name="data"><br/>
    <input type="submit" value="Convert to DOCX">
</form>
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. You can [register](https://www.onlyoffice.com/signup?from=api) a free ONLYOFFICE Cloud and use its public IP address or public DNS that can be found in the **Instances** section of the cloud console.

### Sample of conversion request with the *format* parameter

```sh
curl -F "data=@sample.odt" -F "format=pdf" -F "PDFVer=PDF/A-2a" https://documentserver/hosting/convert-to > result.pdf
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. You can [register](https://www.onlyoffice.com/signup?from=api) a free ONLYOFFICE Cloud and use its public IP address or public DNS that can be found in the **Instances** section of the cloud console.

### Sample of conversion request with the *format* parameter in the HTML format

```html
<form action="https://documentserver/hosting/convert-to" enctype="multipart/form-data" method="post">
    File: <input type="file" name="data"><br/>
    Format: <input type="text" name="format"><br/>
    <input type="submit" value="Convert">
</form>
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. You can [register](https://www.onlyoffice.com/signup?from=api) a free ONLYOFFICE Cloud and use its public IP address or public DNS that can be found in the **Instances** section of the cloud console.
