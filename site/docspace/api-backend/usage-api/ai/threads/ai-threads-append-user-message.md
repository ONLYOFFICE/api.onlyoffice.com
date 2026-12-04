# aiThreadsAppendUserMessage

> aiThreadsAppendUserMessage_200_response aiThreadsAppendUserMessage(AiThreadsAppendUserMessageRequest)

`POST /api/2.0/ai/threads/append-user-message`

Append user message

Stores a user message in a thread and bumps its last-edit date so the thread resurfaces at the top of the list. `threadId` is required, the message has to carry `role: user` and a content that is a non-blank string or a part list with at least one real part - text, a file or image attachment - so an empty or role-less body is rejected rather than stored. The per-kind attachment cap of the chat input is enforced here as well, so a direct API call cannot exceed what the UI allows. Passing `profileId` rebinds the thread to another model, which is how a mid-conversation model switch is recorded. The answer is the stored message itself under `messageId` - the field name is historical, the ID is `messageId.id`; the message is stored as sent and no reply is generated - run a round with `POST api/2.0/ai/ai/send-with-stream` for that.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiThreadsAppendUserMessageRequest** | body | [**AiThreadsAppendUserMessageRequest**](../../models/ai-threads-append-user-message-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/threads/append-user-message" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "threadId": "YOUR_THREAD_ID",
    "message": {
      "role": "user",
      "content": "Summarise the attached contract."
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
  "threadId": "YOUR_THREAD_ID",
  "message": {
    "role": "user",
    "content": "Summarise the attached contract."
  }
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/threads/append-user-message", requestOptions)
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

var api = new ThreadsApi(config);

var body = new AiThreadsAppendUserMessageRequest(
    threadId: "YOUR_THREAD_ID",
    message: new AiThreadMessageLike(role: AiThreadMessageLike.RoleEnum.User, content: new AiThreadMessageLikeContent("Summarise the attached contract.")));

var result = await api.AiThreadsAppendUserMessageAsync(aiThreadsAppendUserMessageRequest: body);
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

	body := docspace_api_sdk.NewAiThreadsAppendUserMessageRequest(
		"YOUR_THREAD_ID",
		*docspace_api_sdk.NewAiThreadMessageLike("user", docspace_api_sdk.AiThreadMessageLikeContent{String: docspace_api_sdk.PtrString("Summarise the attached contract.")}),
	)

	result, _, err := client.AIThreadsAPI.
		AiThreadsAppendUserMessage(ctx).
		AiThreadsAppendUserMessageRequest(*body).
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
from docspace_api_sdk.api.ai.threads_api import ThreadsApi
from docspace_api_sdk.models import (
    AiThreadMessageLike,
    AiThreadMessageLikeContent,
    AiThreadsAppendUserMessageRequest,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ThreadsApi(api_client)

    body = AiThreadsAppendUserMessageRequest(
        thread_id="YOUR_THREAD_ID",
        message=AiThreadMessageLike(role="user", content=AiThreadMessageLikeContent("Summarise the attached contract.")),
    )

    result = api.ai_threads_append_user_message(ai_threads_append_user_message_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.ThreadsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        ThreadsApi api = new ThreadsApi(apiClient);

        AiThreadsAppendUserMessageRequest body = new AiThreadsAppendUserMessageRequest()
                .threadId("YOUR_THREAD_ID")
                .message(new AiThreadMessageLike().role(AiThreadMessageLike.RoleEnum.USER).content(new AiThreadMessageLikeContent()));

        AiThreadsAppendUserMessage200Response result = api.aiThreadsAppendUserMessage(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIThreadsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiThreadMessageLike
import onlyoffice.docspace.api.sdk.models.AiThreadMessageLikeContent
import onlyoffice.docspace.api.sdk.models.AiThreadsAppendUserMessageRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIThreadsApi::class.java)

    val body = AiThreadsAppendUserMessageRequest(
        threadId = "YOUR_THREAD_ID",
        message = AiThreadMessageLike(role = AiThreadMessageLike.Role.user, content = AiThreadMessageLikeContent())
    )

    val response = api.aiThreadsAppendUserMessage(aiThreadsAppendUserMessageRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\ThreadsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiThreadMessageLike;
use OpenAPI\Client\Model\AiThreadsAppendUserMessageRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ThreadsApi(null, $config);

$body = (new AiThreadsAppendUserMessageRequest())
    ->setThreadId("YOUR_THREAD_ID")
    ->setMessage((new AiThreadMessageLike())->setRole(AiThreadMessageLike::ROLE_USER)->setContent("Summarise the attached contract."));

$result = $api->aiThreadsAppendUserMessage(ai_threads_append_user_message_request: $body);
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

api = DocspaceApiSdk::AI::ThreadsApi.new

body = DocspaceApiSdk::AiThreadsAppendUserMessageRequest.new(
  thread_id: 'YOUR_THREAD_ID',
  message: DocspaceApiSdk::AiThreadMessageLike.new(role: 'user', content: 'Summarise the attached contract.')
)

result = api.ai_threads_append_user_message(body)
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

let body = AiThreadsAppendUserMessageRequest(
    threadId: "YOUR_THREAD_ID",
    message: AiThreadMessageLike(role: AiThreadMessageLike.Role.user, content: AiThreadMessageLikeContent.typeString("Summarise the attached contract."))
)

let result = try await AIThreadsApi.aiThreadsAppendUserMessage(
    aiThreadsAppendUserMessageRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiThreadMessageLikeRoleEnum,
    AiThreadsAppendUserMessageRequest,
    Configuration,
    ThreadsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ThreadsApi(config);

    const body: AiThreadsAppendUserMessageRequest = {
        threadId: "YOUR_THREAD_ID",
        message: { role: AiThreadMessageLikeRoleEnum.User, content: "Summarise the attached contract." },
    };

    const response = await api.aiThreadsAppendUserMessage({
        aiThreadsAppendUserMessageRequest: body,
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
| **200** | The stored message, under `messageId`, with the ID storage assigned to it in `messageId.id`. | [**aiThreadsAppendUserMessage_200_response**](../../models/ai-threads-append-user-message-200-response.md) | - |
| **400** | `threadId` is missing, the message is empty or does not carry `role: user`, it carries more attachments than the limit allows, or `profileId` is not a hyphenated UUID. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | `profileId` names no profile; the message is not stored. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**aiThreadsAppendUserMessage_200_response**](../../models/ai-threads-append-user-message-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
