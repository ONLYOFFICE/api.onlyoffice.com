# aiAttachmentsLinkToMessage

> AiSuccessResponse aiAttachmentsLinkToMessage(AiAttachmentsLinkToMessageRequest)

`POST /api/2.0/ai/attachments/link-to-message`

Link to message

Binds draft attachments to the chat message that owns them, after that message has been persisted, so that deleting the message removes them too. All three of `ids`, `messageId` and `threadId` are required, `ids` names at most 100 attachments, and the references are verified rather than trusted: an unknown message answers 404, a message that belongs to a different thread answers 400, and attachments that no longer exist answer 404 naming each missing ID. That verification exists because the underlying binding call skips unknown IDs silently, which used to report success for a link that had not happened. Drafts stay unbound until this succeeds.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiAttachmentsLinkToMessageRequest** | body | [**AiAttachmentsLinkToMessageRequest**](../../models/ai-attachments-link-to-message-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/attachments/link-to-message" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "ids": [],
    "messageId": "YOUR_MESSAGE_ID",
    "threadId": "YOUR_THREAD_ID"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "ids": [],
  "messageId": "YOUR_MESSAGE_ID",
  "threadId": "YOUR_THREAD_ID"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/attachments/link-to-message", requestOptions)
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

var body = new AiAttachmentsLinkToMessageRequest(
    ids: new List<string>(),
    messageId: "YOUR_MESSAGE_ID",
    threadId: "YOUR_THREAD_ID");

var result = await api.AiAttachmentsLinkToMessageAsync(aiAttachmentsLinkToMessageRequest: body);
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

	body := docspace_api_sdk.NewAiAttachmentsLinkToMessageRequest([]string{}, "YOUR_MESSAGE_ID", "YOUR_THREAD_ID")

	result, _, err := client.AIAttachmentsAPI.
		AiAttachmentsLinkToMessage(ctx).
		AiAttachmentsLinkToMessageRequest(*body).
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
from docspace_api_sdk.models import AiAttachmentsLinkToMessageRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AttachmentsApi(api_client)

    body = AiAttachmentsLinkToMessageRequest(
        ids=[],
        message_id="YOUR_MESSAGE_ID",
        thread_id="YOUR_THREAD_ID",
    )

    result = api.ai_attachments_link_to_message(ai_attachments_link_to_message_request=body)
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

import java.util.ArrayList;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        AttachmentsApi api = new AttachmentsApi(apiClient);

        AiAttachmentsLinkToMessageRequest body = new AiAttachmentsLinkToMessageRequest()
                .ids(new ArrayList<>())
                .messageId("YOUR_MESSAGE_ID")
                .threadId("YOUR_THREAD_ID");

        AiSuccessResponse result = api.aiAttachmentsLinkToMessage(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAttachmentsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiAttachmentsLinkToMessageRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAttachmentsApi::class.java)

    val body = AiAttachmentsLinkToMessageRequest(
        ids = emptyList(),
        messageId = "YOUR_MESSAGE_ID",
        threadId = "YOUR_THREAD_ID"
    )

    val response = api.aiAttachmentsLinkToMessage(aiAttachmentsLinkToMessageRequest = body)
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
use OpenAPI\Client\Model\AiAttachmentsLinkToMessageRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AttachmentsApi(null, $config);

$body = (new AiAttachmentsLinkToMessageRequest())
    ->setIds([])
    ->setMessageId("YOUR_MESSAGE_ID")
    ->setThreadId("YOUR_THREAD_ID");

$result = $api->aiAttachmentsLinkToMessage(ai_attachments_link_to_message_request: $body);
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

body = DocspaceApiSdk::AiAttachmentsLinkToMessageRequest.new(
  ids: [],
  message_id: 'YOUR_MESSAGE_ID',
  thread_id: 'YOUR_THREAD_ID'
)

result = api.ai_attachments_link_to_message(body)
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

let body = AiAttachmentsLinkToMessageRequest(
    ids: [],
    messageId: "YOUR_MESSAGE_ID",
    threadId: "YOUR_THREAD_ID"
)

let result = try await AIAttachmentsApi.aiAttachmentsLinkToMessage(
    aiAttachmentsLinkToMessageRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiAttachmentsLinkToMessageRequest,
    AttachmentsApi,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AttachmentsApi(config);

    const body: AiAttachmentsLinkToMessageRequest = {
        ids: [],
        messageId: "YOUR_MESSAGE_ID",
        threadId: "YOUR_THREAD_ID",
    };

    const response = await api.aiAttachmentsLinkToMessage({
        aiAttachmentsLinkToMessageRequest: body,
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
| **200** | Confirms the attachments are now bound to the message. | [**AiSuccessResponse**](../../models/ai-success-response.md) | - |
| **400** | The attachment or message reference is malformed, or `ids` names more than 100 attachments. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The message or the attachment does not exist. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiSuccessResponse**](../../models/ai-success-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
