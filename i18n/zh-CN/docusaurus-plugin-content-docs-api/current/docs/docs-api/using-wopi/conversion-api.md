---
sidebar_position: -3
---

# 转换 API

在线办公中要转换不同的文件格式，就要用到 POST 请求。这些请求被发送到 `/hosting/convert-to/<format>` 端点。`/cool/convert-to/<format>` 和 `/lool/convert-to/<format>` 端点是它的别名，为使用 Collabora 路径的客户端（例如 Nextcloud）而保留。在 10.0.5 版本之前，只能使用这两个端点。从 10.0.5 版本开始，仅接受来自[服务器设置](../get-started/configuration/server-config/server-config.md#wopi) `wopi.convertTo.allowedAddresses` 中地址的转换请求，默认为私有网络。其他请求将收到 403 错误。

## 请求参数及其说明：

| 参数        | 类型    | 是否必填 | 描述                                                                                                                             |
| ---------------- | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| format           | string  | 必填 | 输出文件格式。通过端点路径或表单字段传递。                                                                                                                |
| PDFVer           | string  | 非必填的 | 输出文件的 PDF/A 版本：**PDF/A-1a** 或 **PDF/A-2a**。其他 PDF/A 版本将替换为最接近的支持版本。在版本 10.0.5 之前，仅支持 PDF/A-2a。 |
| FullSheetPreview | boolean | 非必填的 | 指定完整工作表预览是否可用。                                                                          |
| file             | object  | 必填 | 要转换的文件，作为任意名称的 multipart 表单字段发送，例如 `data`。                                                                                                       |
| lang             | string  | 非必填的 | 默认格式语言。它用于日期类型的单元格。如果指定了语言，它决定了显示/输出格式。通过表单字段传递，例如 `lang=en-US`。 |
| Password         | string  | 非必填的 | 受保护文档的密码。从版本 8.2 开始可用。                                                                      |
| PasswordToOpen   | string  | 非必填的 | 打开受保护文档的密码。从版本 8.2 开始可用。                                                                  |

## 请求示例

### 转换请求示例

```sh
curl -F "data=@sample.txt" https://documentserver/hosting/convert-to/docx > result.docx
```

其中 **documentserver** 是安装了 ONLYOFFICE 文档的服务器的名称。对于 10.0.5 之前的版本，请改用 `/cool/convert-to` 端点。

### HTML 格式的转换请求示例

```html
<form action="https://documentserver/hosting/convert-to/docx" enctype="multipart/form-data" method="post">
    File: <input type="file" name="data"><br/>
    <input type="submit" value="Convert to DOCX">
</form>
```

其中 **documentserver** 是安装了 ONLYOFFICE 文档的服务器的名称。您可以[注册](https://www.onlyoffice.com/zh/signup?from=api)一个免费的 ONLYOFFICE 云，并使用其公共 IP 地址或公共 DNS，这些地址或 DNS 可以在云控制台的**实例**部分找到。

### 带有*格式*参数的转换请求示例

```sh
curl -F "data=@sample.odt" -F "format=pdf" -F "PDFVer=PDF/A-2a" https://documentserver/hosting/convert-to > result.pdf
```

其中 **documentserver** 是安装了 ONLYOFFICE 文档的服务器的名称。您可以[注册](https://www.onlyoffice.com/zh/signup?from=api)一个免费的 ONLYOFFICE 云，并使用其公共 IP 地址或公共 DNS，这些地址或 DNS 可以在云控制台的**实例**部分找到。

### *格式*参数为 HTML 格式的转换请求示例

```html
<form action="https://documentserver/hosting/convert-to" enctype="multipart/form-data" method="post">
    File: <input type="file" name="data"><br/>
    Format: <input type="text" name="format"><br/>
    <input type="submit" value="Convert">
</form>
```

其中 **documentserver** 是安装了 ONLYOFFICE 文档的服务器的名称。您可以[注册](https://www.onlyoffice.com/zh/signup?from=api)一个免费的 ONLYOFFICE 云，并使用其公共 IP 地址或公共 DNS，这些地址或 DNS 可以在云控制台的**实例**部分找到。
