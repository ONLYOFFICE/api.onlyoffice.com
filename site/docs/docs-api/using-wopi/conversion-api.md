---
sidebar_position: -3
---

# Conversion API

In order to convert different file formats in the online office, the POST request should be used. These requests are sent to the */hosting/convert-to/\<format>&\<lang=xx-XX>* endpoint. Before version 10.0.5, the */cool/convert-to/\<format>&\<lang=xx-XX>* or */lool/convert-to/\<format>&\<lang=xx-XX>* endpoint is used instead. Starting from version 10.0.5, the conversion requests are accepted only from the addresses in the `wopi.convertTo.allowedAddresses` [server setting](../get-started/configuration/server-config/server-config.md#wopi), which are private networks by default. Other requests get the 403 error.

## Request parameters and their description

| Parameter        | Type    | Presence | Description                                                                                                                             |
| ---------------- | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| format           | string  | required | The output file format.                                                                                                                 |
| PDFVer           | string  | optional | The PDF/A version of the output file: **PDF/A-1a** or **PDF/A-2a**. Other PDF/A versions are replaced with the closest supported one. Before version 10.0.5, only PDF/A-2a is supported. |
| FullSheetPreview | boolean | optional | Whether the full sheet previews will be available or not.                                                                          |
| file             | object  | required | A file to convert in the payload.                                                                                                       |
| lang             | string  | optional | The default format language. It is used for the date type cells. If the language is specified, it determines the display/output format. |
| Password         | string  | optional | A password for the protected document. Available from version 8.2.                                                                      |
| PasswordToOpen   | string  | optional | A password to open the protected document. Available from version 8.2.                                                                  |

## Examples of requests

### Sample of conversion request

```sh
curl -F "data=sample.txt" https://documentserver/cool/convert-to/docx > result.docx
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed.

### Sample of conversion request in the HTML format

```html
<form action="https://documentserver/cool/convert-to/docx" enctype="multipart/form-data" method="post">
    File: <input type="file" name="data"><br/>
    <input type="submit" value="Convert to DOCX">
</form>
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. You can [register](https://www.onlyoffice.com/signup?from=api) a free ONLYOFFICE Cloud and use its public IP address or public DNS that can be found in the **Instances** section of the cloud console.

### Sample of conversion request with the *format* parameter

```sh
curl -F "data=sample.odt" -F "format=pdf" -F "PDFVer=PDF/A-2a" https://documentserver/cool/convert-to > result.pdf
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. You can [register](https://www.onlyoffice.com/signup?from=api) a free ONLYOFFICE Cloud and use its public IP address or public DNS that can be found in the **Instances** section of the cloud console.

### Sample of conversion request with the *format* parameter in the HTML format

```html
<form action="https://documentserver/cool/convert-to" enctype="multipart/form-data" method="post">
    File: <input type="file" name="data"><br/>
    Format: <input type="text" name="format"><br/>
    <input type="submit" value="Convert">
</form>
```

where the **documentserver** is the name of the server with the ONLYOFFICE Docs installed. You can [register](https://www.onlyoffice.com/signup?from=api) a free ONLYOFFICE Cloud and use its public IP address or public DNS that can be found in the **Instances** section of the cloud console.
