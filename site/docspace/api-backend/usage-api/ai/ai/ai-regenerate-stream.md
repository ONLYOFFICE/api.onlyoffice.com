# aiRegenerateStream

> aiSendWithStream_200_response aiRegenerateStream(AiRegenerateStreamRequest)

`POST /api/2.0/ai/ai/regenerate-stream`

Regenerate stream

Re-rolls the last assistant reply of an existing thread: the previous reply and any tool-call hops after the last user message are replaced, and a fresh reply is streamed as newline-delimited `ChatEvent` objects against the unchanged prompt. The thread has to exist already, `threadId` is required, and no title is generated. A finished previous reply is kept as an earlier version in the new reply's `metadata.custom.replyVersions`, so the user can switch back to it; only the active version is the message's content and the history the model gets next. Unlike `send-with-stream` the profile is not verified before the stream opens, so an unusable model surfaces as an error frame inside the 200 rather than as a 4xx. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project's own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiRegenerateStreamRequest** | body | [**AiRegenerateStreamRequest**](../../models/ai-regenerate-stream-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -N -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/ai/regenerate-stream" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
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
  "threadId": "YOUR_THREAD_ID"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/ai/regenerate-stream", requestOptions)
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

var body = new AiRegenerateStreamRequest(threadId: "YOUR_THREAD_ID");

var result = await api.AiRegenerateStreamAsync(aiRegenerateStreamRequest: body);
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

	body := docspace_api_sdk.NewAiRegenerateStreamRequest("YOUR_THREAD_ID")

	result, _, err := client.AIAIAPI.
		AiRegenerateStream(ctx).
		AiRegenerateStreamRequest(*body).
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
from docspace_api_sdk.models import AiRegenerateStreamRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AIApi(api_client)

    body = AiRegenerateStreamRequest(thread_id="YOUR_THREAD_ID")

    result = api.ai_regenerate_stream(ai_regenerate_stream_request=body)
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

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        AIApi api = new AIApi(apiClient);

        AiRegenerateStreamRequest body = new AiRegenerateStreamRequest().threadId("YOUR_THREAD_ID");

        AiSendWithStream200Response result = api.aiRegenerateStream(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAIApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiRegenerateStreamRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAIApi::class.java)

    val body = AiRegenerateStreamRequest(threadId = "YOUR_THREAD_ID")

    val response = api.aiRegenerateStream(aiRegenerateStreamRequest = body)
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
use OpenAPI\Client\Model\AiRegenerateStreamRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AIApi(null, $config);

$body = (new AiRegenerateStreamRequest())
    ->setThreadId("YOUR_THREAD_ID");

$result = $api->aiRegenerateStream(ai_regenerate_stream_request: $body);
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

body = DocspaceApiSdk::AiRegenerateStreamRequest.new(thread_id: 'YOUR_THREAD_ID')

result = api.ai_regenerate_stream(body)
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

let body = AiRegenerateStreamRequest(threadId: "YOUR_THREAD_ID")

let result = try await AIApi.aiRegenerateStream(
    aiRegenerateStreamRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AIApi,
    AiRegenerateStreamRequest,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AIApi(config);

    const body: AiRegenerateStreamRequest = { threadId: "YOUR_THREAD_ID" };

    const response = await api.aiRegenerateStream({ aiRegenerateStreamRequest: body });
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
| **400** | The body is not an object, `threadId` is missing or not a string (`threadId is required and must be a string`), or `entityId`, `contextEntityId` or `profileId` is neither a string nor null (`<field> must be a string`). Inside an AI project, a model the round would run on (the project's, else the portal's Chat binding) that no profile carries any more (removed, or restricted out of the catalogue) answers `unknown profileId: <id>` with `code: projectModelUnavailable`. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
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
