# 请求体中的令牌

从 5.2 版本开始，可以在 ONLYOFFICE 文档的请求体参数中使用令牌。要启用它，请将配置文件中的 [services.CoAuthoring.token.inbox.inBody](../../../get-started/configuration/server-config/server-config.md#services.CoAuthoring.token.inbox.inBody) 和 [services.CoAuthoring.token.outbox.inBody](../../../get-started/configuration/server-config/server-config.md#services.CoAuthoring.token.outbox.inBody) 设置为 `true`。

## 配置参数

| 参数                                | 类型    | 示例 | 描述                                                        |
| ---------------------------------------- | ------- | ------- | ------------------------------------------------------------------ |
| services.CoAuthoring.token.inbox.inBody  | boolean | false   | 是否在传入请求体中启用令牌。 |
| services.CoAuthoring.token.outbox.inBody | boolean | false   | 是否在传出请求体中启用令牌。 |

JSON Web 令牌的 `payload` 包含请求正文参数。

:::info
在以下示例中，`example.com` 代表安装**文档存储服务**的服务器。请参阅[工作原理](../../../get-started/how-it-works/how-it-works.md)章节了解更多关于 ONLYOFFICE 文档服务客户端-服务器交互的信息。
:::

## 传入请求 {#incoming-request}

:::note
从 10.0 版本开始，传入请求的令牌可以包含 `operation` 字段，用于标明请求类型：**文档命令服务**为 `command`，**文档转换服务**为 `converter`，**文档生成服务**为 `docbuilder`。建议添加此字段。如果包含该字段，其值必须与请求发送到的服务一致。如果不包含该字段，**文档命令服务**和**文档生成服务**仅接受只含其请求所列参数的令牌。[/converter/from-file](../../conversion-api/request-from-file.md) 和 [/docbuilder/from-file](../../document-builder-api.md#sending-the-script-as-a-file) 请求必须包含该字段；如果[服务器设置](../../../get-started/configuration/server-config/server-config.md#token) `services.CoAuthoring.token.purposeCheck` 为 `strict`，则上述所有请求都必须包含该字段。这些服务也不再接受编辑器配置中的令牌。
:::

### 获取文档状态 {#get-document-status}

使用从**文档存储服务**到[文档命令服务](../../command-service/command-service.md)的命令对传入请求执行验证。

示例参数：

  ``` json
  {
    "c": "info",
    "key": "Khirz6zTPdfd7"
  }
  ```

这些参数必须编码到令牌中，以便请求看起来像这样：

**Request:**

```bash
curl -X POST "https://documentserver/command" \
  -H "Content-Type: application/json" \
  -d '{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjIjoiaW5mbyIsImtleSI6IktoaXJ6NnpUUGRmZDcifQ.r_6sThjFABsHMNHhkVdHDSz4jwkbXRQNYdvawkBGJgg"
  }'
```

如您所见，不需要将上述参数包含在请求正文中，因为它们都已编码到令牌中并在其中发送。

### 转换文档 {#convert-document}

使用从**文档存储服务**到[文档转换服务](../../conversion-api/request.md)的命令对传入请求执行验证。

示例参数：

  ``` json
  {
    "filetype": "docx",
    "key": "Khirz6zTPdfd7",
    "outputtype": "pdf",
    "title": "Example Document Title.docx",
    "url": "https://example.com/url-to-example-document.docx"
  }
  ```

**Request:**

```bash
curl -X POST "https://documentserver/converter" \
  -H "Content-Type: application/json" \
  -d '{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmaWxldHlwZSI6ImRvY3giLCJrZXkiOiJLaGlyejZ6VFBkZmQ3Iiwib3V0cHV0dHlwZSI6InBkZiIsInRpdGxlIjoiRXhhbXBsZSBEb2N1bWVudCBUaXRsZS5kb2N4IiwidXJsIjoiaHR0cDovL2V4YW1wbGUuY29tL3VybC10by1leGFtcGxlLWRvY3VtZW50LmRvY3gifQ.U-YAfuuy7clWjn-xOncfJ-sxVG5DlcYn0AOzJYkoR0M"
  }'
```

### 文档生成器 {#document-builder}

使用从**文档存储服务**到[文档生成器服务](../../../get-started/how-it-works/how-it-works.md)的命令对传入请求执行验证。

示例参数：

  ``` json
  {
    "async": true,
    "url": "https://example.com/url-to-example-script.js"
  }
  ```

**Request:**

```bash
curl -X POST "https://documentserver/docbuilder" \
  -H "Content-Type: application/json" \
  -d '{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhc3luYyI6dHJ1ZSwidXJsIjoiaHR0cHM6Ly9leGFtcGxlLmNvbS91cmwtdG8tZXhhbXBsZS1zY3JpcHQuanMifQ.jQ9VN6BUntLel-sKN5CGvWPnq3hDU1WJIA18LaQqs_I"
  }'
```

## 传出请求 {#outgoing-requests}

:::note
从 10.0 版本开始，每个传出请求的令牌还包含 `operation` 字段，用于标明请求类型：对 `callbackUrl` 地址的请求为 `callback`，文件和文档更改下载请求为 `download`。如果传入请求的令牌包含其中任一值，ONLYOFFICE 文档将拒绝该请求。
:::

### 关闭时回调（无更改） {#callback-on-close-without-changes}

**文档编辑服务**对 "[callbackUrl](../../../usage-api/config/editor/editor.md#callbackurl)" 地址的传出请求执行验证。

示例参数：

  ``` json
  {
    "key": "Khirz6zTPdfd7",
    "status": 4
  }
  ```

**Request:**

```bash
curl -X POST "https://example.com/url-to-callback" \
  -H "Content-Type: application/json" \
  -d '{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJrZXkiOiJLaGlyejZ6VFBkZmQ3Iiwic3RhdHVzIjo0LCJvcGVyYXRpb24iOiJjYWxsYmFjayJ9.4350Gsw3fFOH9EC_tnY9iJ_PfAbKW8ZiNU4wiBagHdU"
  }'
```

当从 ONLYOFFICE 文档执行 GET 请求时，会添加带有令牌的[授权头](./token-in-header.md)。
