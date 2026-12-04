# aiAttachmentsSaveFile

> AiAttachment aiAttachmentsSaveFile(AiAttachmentsSaveFileRequest)

`POST /api/2.0/ai/attachments/save-file`

Save file

Stores one file attachment as a draft and returns it, so its ID can be attached to a message later. `input` carries the host `path` - the DocSpace entry ID the AI backend resolves server-side - the text `content` already extracted from that file, the ONLYOFFICE numeric file `type`, and optionally a `title`; the text is what the model reads, so this operation does not open the file itself. Archives are refused outright, whatever their declared name says. Drafts are not bound to a conversation until `POST api/2.0/ai/attachments/link-to-message` is called, so an unlinked draft outlives the round that created it.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiAttachmentsSaveFileRequest** | body | [**AiAttachmentsSaveFileRequest**](../../models/ai-attachments-save-file-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/attachments/save-file" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "input": {
      "path": "YOUR_PATH",
      "content": "YOUR_CONTENT",
      "type": 0
    }
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "input": {
    "path": "YOUR_PATH",
    "content": "YOUR_CONTENT",
    "type": 0
  }
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/attachments/save-file", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.AI;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new AttachmentsApi(config);

var body = new AiAttachmentsSaveFileRequest(
    input: new AiAttachmentsSaveFileRequestInput(path: "YOUR_PATH", content: "YOUR_CONTENT", type: 0));

var result = await api.AiAttachmentsSaveFileAsync(aiAttachmentsSaveFileRequest: body);
Console.WriteLine(result);
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"

	docspace_api_sdk "github.com/ONLYOFFICE/docspace-api-sdk-go/v4"
)

func main() {
	cfg := docspace_api_sdk.NewConfiguration()
	cfg.Servers = docspace_api_sdk.ServerConfigurations{
		{URL: "https://yourportal.onlyoffice.com"},
	}

	client := docspace_api_sdk.NewAPIClient(cfg)
	ctx := context.WithValue(context.Background(), docspace_api_sdk.ContextAccessToken, "YOUR_API_KEY")

	body := docspace_api_sdk.NewAiAttachmentsSaveFileRequest(
		*docspace_api_sdk.NewAiAttachmentsSaveFileRequestInput("YOUR_PATH", "YOUR_CONTENT", 0),
	)

	result, _, err := client.AIAttachmentsAPI.
		AiAttachmentsSaveFile(ctx).
		AiAttachmentsSaveFileRequest(*body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}

	out, err := json.MarshalIndent(result, "", "  ")
	if err != nil {
		log.Fatal(err)
	}

	fmt.Println(string(out))
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.ai.attachments_api import AttachmentsApi
from docspace_api_sdk.models import (
    AiAttachmentsSaveFileRequest,
    AiAttachmentsSaveFileRequestInput,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AttachmentsApi(api_client)

    body = AiAttachmentsSaveFileRequest(
        input=AiAttachmentsSaveFileRequestInput(path="YOUR_PATH", content="YOUR_CONTENT", type=0),
    )

    result = api.ai_attachments_save_file(ai_attachments_save_file_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.AttachmentsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.math.BigDecimal;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        AttachmentsApi api = new AttachmentsApi(apiClient);

        AiAttachmentsSaveFileRequest body = new AiAttachmentsSaveFileRequest()
                .input(new AiAttachmentsSaveFileRequestInput().path("YOUR_PATH").content("YOUR_CONTENT").type(BigDecimal.ZERO));

        AiAttachment result = api.aiAttachmentsSaveFile(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAttachmentsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiAttachmentsSaveFileRequest
import onlyoffice.docspace.api.sdk.models.AiAttachmentsSaveFileRequestInput

import java.math.BigDecimal
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAttachmentsApi::class.java)

    val body = AiAttachmentsSaveFileRequest(
        input = AiAttachmentsSaveFileRequestInput(path = "YOUR_PATH", content = "YOUR_CONTENT", type = BigDecimal.ZERO)
    )

    val response = api.aiAttachmentsSaveFile(aiAttachmentsSaveFileRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\AttachmentsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiAttachmentsSaveFileRequest;
use OpenAPI\Client\Model\AiAttachmentsSaveFileRequestInput;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AttachmentsApi(null, $config);

$body = (new AiAttachmentsSaveFileRequest())
    ->setInput((new AiAttachmentsSaveFileRequestInput())->setPath("YOUR_PATH")->setContent("YOUR_CONTENT")->setType(0));

$result = $api->aiAttachmentsSaveFile(ai_attachments_save_file_request: $body);
print_r($result);
```

</TabItem>
<TabItem value="ruby" label="Ruby">

```ruby
require 'docspace-api-sdk'

DocspaceApiSdk.configure do |config|
  config.scheme = 'https'
  config.host = 'yourportal.onlyoffice.com'
  config.access_token = 'YOUR_API_KEY'
end

api = DocspaceApiSdk::AI::AttachmentsApi.new

body = DocspaceApiSdk::AiAttachmentsSaveFileRequest.new(
  input: DocspaceApiSdk::AiAttachmentsSaveFileRequestInput.new(path: 'YOUR_PATH', content: 'YOUR_CONTENT', type: 0.0)
)

result = api.ai_attachments_save_file(body)
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = AiAttachmentsSaveFileRequest(
    input: AiAttachmentsSaveFileRequestInput(path: "YOUR_PATH", content: "YOUR_CONTENT", type: 0)
)

let result = try await AIAttachmentsApi.aiAttachmentsSaveFile(
    aiAttachmentsSaveFileRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiAttachmentsSaveFileRequest,
    AttachmentsApi,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AttachmentsApi(config);

    const body: AiAttachmentsSaveFileRequest = {
        input: { path: "YOUR_PATH", content: "YOUR_CONTENT", type: 0 },
    };

    const response = await api.aiAttachmentsSaveFile({
        aiAttachmentsSaveFileRequest: body,
    });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The stored draft, whose ID links it to a message later. | [**AiAttachment**](../../models/ai-attachment.md) | - |
| **400** | The attachment payload is malformed, or `input.path` is missing or empty. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | `input.path` names an entry that does not exist or that the caller cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiAttachment**](../../models/ai-attachment.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
