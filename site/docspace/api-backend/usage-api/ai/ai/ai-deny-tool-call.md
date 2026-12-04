# aiDenyToolCall

> aiSendWithStream_200_response aiDenyToolCall(AiToolCallData)

`POST /api/2.0/ai/ai/deny-tool-call`

Deny tool call

Refuses the tool call a chat round is paused on and resumes it immediately, streaming the continuation as newline-delimited `ChatEvent` objects. The literal `User deny tool call` is persisted in place of the tool result, so the model sees an explicit refusal rather than a missing answer and may reply without the tool or ask for something else. Nothing is executed and no result is accepted from the caller. Use `POST api/2.0/ai/ai/approve-tool-call` to supply a result instead. The project context is applied again on resume: when `entityId` names an AI project, the project's own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiToolCallData** | body | [**AiToolCallData**](../../models/ai-tool-call-data.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -N -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/ai/deny-tool-call" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "threadId": "11111111-1111-1111-1111-111111111111",
    "messageId": "22222222-2222-2222-2222-222222222222",
    "idx": 0
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "threadId": "11111111-1111-1111-1111-111111111111",
  "messageId": "22222222-2222-2222-2222-222222222222",
  "idx": 0
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/ai/deny-tool-call", requestOptions)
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

var api = new AIApi(config);

var body = new AiToolCallData(
    threadId: "11111111-1111-1111-1111-111111111111",
    messageId: "22222222-2222-2222-2222-222222222222",
    idx: 0m);

var result = await api.AiDenyToolCallAsync(aiToolCallData: body);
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

	body := docspace_api_sdk.NewAiToolCallData(
		"11111111-1111-1111-1111-111111111111",
		"22222222-2222-2222-2222-222222222222",
		0,
	)

	result, _, err := client.AIAIAPI.
		AiDenyToolCall(ctx).
		AiToolCallData(*body).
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
from docspace_api_sdk.api.ai.ai_api import AIApi
from docspace_api_sdk.models import AiToolCallData

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AIApi(api_client)

    body = AiToolCallData(
        thread_id="11111111-1111-1111-1111-111111111111",
        message_id="22222222-2222-2222-2222-222222222222",
        idx=0,
    )

    result = api.ai_deny_tool_call(ai_tool_call_data=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.AIApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.math.BigDecimal;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        AIApi api = new AIApi(apiClient);

        AiToolCallData body = new AiToolCallData()
                .threadId("11111111-1111-1111-1111-111111111111")
                .messageId("22222222-2222-2222-2222-222222222222")
                .idx(new BigDecimal("0"));

        AiSendWithStream200Response result = api.aiDenyToolCall(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAIApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiToolCallData

import java.math.BigDecimal
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAIApi::class.java)

    val body = AiToolCallData(
        threadId = "11111111-1111-1111-1111-111111111111",
        messageId = "22222222-2222-2222-2222-222222222222",
        idx = BigDecimal("0")
    )

    val response = api.aiDenyToolCall(aiToolCallData = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\AIApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiToolCallData;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AIApi(null, $config);

$body = (new AiToolCallData())
    ->setThreadId("11111111-1111-1111-1111-111111111111")
    ->setMessageId("22222222-2222-2222-2222-222222222222")
    ->setIdx(0);

$result = $api->aiDenyToolCall(ai_tool_call_data: $body);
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

api = DocspaceApiSdk::AI::AIApi.new

body = DocspaceApiSdk::AiToolCallData.new(
  thread_id: '11111111-1111-1111-1111-111111111111',
  message_id: '22222222-2222-2222-2222-222222222222',
  idx: 0
)

result = api.ai_deny_tool_call(body)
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

let body = AiToolCallData(
    threadId: "11111111-1111-1111-1111-111111111111",
    messageId: "22222222-2222-2222-2222-222222222222",
    idx: 0
)

let result = try await AIApi.aiDenyToolCall(
    aiToolCallData: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AIApi,
    AiToolCallData,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AIApi(config);

    const body: AiToolCallData = {
        threadId: "11111111-1111-1111-1111-111111111111",
        messageId: "22222222-2222-2222-2222-222222222222",
        idx: 0,
    };

    const response = await api.aiDenyToolCall({ aiToolCallData: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Newline-delimited stream of chat events — one JSON `ChatEvent` object per line. | [**aiSendWithStream_200_response**](../../models/ai-send-with-stream-200-response.md) | - |
| **400** | The body is not an object, `threadId` or `messageId` is missing or not a string, `idx` is missing or not an integer, or `entityId`, `contextEntityId` or `profileId` is neither a string nor null (`<field> must be a string`). Inside an AI project, a model the round would run on (the project's, else the portal's Chat binding) that no profile carries any more (removed, or restricted out of the catalogue) answers `unknown profileId: <id>` with `code: projectModelUnavailable`. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, the thread belongs to another member, or the room named by `entityId` is one the caller cannot open. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The thread does not exist. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **409** | `entityId` names an AI project with no model configured, or whose model cannot chat (`code: projectModelUnavailable`). | [**aiSend_409_response**](../../models/ai-send-409-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**aiSendWithStream_200_response**](../../models/ai-send-with-stream-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/x-ndjson, application/json, text/plain
