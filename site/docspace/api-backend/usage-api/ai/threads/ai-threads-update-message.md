# aiThreadsUpdateMessage

> AiSuccessResponse aiThreadsUpdateMessage(AiThreadsUpdateMessageRequest)

`PUT /api/2.0/ai/threads/update-message`

Update message

Replaces the content of one stored message, which is how the edit and regenerate flows change a message outside the streaming lifecycle. The whole message is overwritten by the one supplied rather than merged, so send a complete object with a known `role` and a content that is a non-blank string or a part list with at least one real part - a tool-call-only assistant message counts, an empty list does not. The role has to match the stored message's: a user message cannot be turned into an assistant one. An unknown `messageId` answers 404. The answer only confirms the write.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiThreadsUpdateMessageRequest** | body | [**AiThreadsUpdateMessageRequest**](../../models/ai-threads-update-message-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/threads/update-message" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "messageId": "YOUR_MESSAGE_ID",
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
  "messageId": "YOUR_MESSAGE_ID",
  "message": {
    "role": "user",
    "content": "Summarise the attached contract."
  }
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/threads/update-message", requestOptions)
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

var body = new AiThreadsUpdateMessageRequest(
    messageId: "YOUR_MESSAGE_ID",
    message: new AiThreadMessageLike(role: AiThreadMessageLike.RoleEnum.User, content: new AiThreadMessageLikeContent("Summarise the attached contract.")));

var result = await api.AiThreadsUpdateMessageAsync(aiThreadsUpdateMessageRequest: body);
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

	body := docspace_api_sdk.NewAiThreadsUpdateMessageRequest(
		"YOUR_MESSAGE_ID",
		*docspace_api_sdk.NewAiThreadMessageLike("user", docspace_api_sdk.AiThreadMessageLikeContent{String: docspace_api_sdk.PtrString("Summarise the attached contract.")}),
	)

	result, _, err := client.AIThreadsAPI.
		AiThreadsUpdateMessage(ctx).
		AiThreadsUpdateMessageRequest(*body).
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
    AiThreadsUpdateMessageRequest,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ThreadsApi(api_client)

    body = AiThreadsUpdateMessageRequest(
        message_id="YOUR_MESSAGE_ID",
        message=AiThreadMessageLike(role="user", content=AiThreadMessageLikeContent("Summarise the attached contract.")),
    )

    result = api.ai_threads_update_message(ai_threads_update_message_request=body)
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

        AiThreadsUpdateMessageRequest body = new AiThreadsUpdateMessageRequest()
                .messageId("YOUR_MESSAGE_ID")
                .message(new AiThreadMessageLike().role(AiThreadMessageLike.RoleEnum.USER).content(new AiThreadMessageLikeContent()));

        AiSuccessResponse result = api.aiThreadsUpdateMessage(body);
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
import onlyoffice.docspace.api.sdk.models.AiThreadsUpdateMessageRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIThreadsApi::class.java)

    val body = AiThreadsUpdateMessageRequest(
        messageId = "YOUR_MESSAGE_ID",
        message = AiThreadMessageLike(role = AiThreadMessageLike.Role.user, content = AiThreadMessageLikeContent())
    )

    val response = api.aiThreadsUpdateMessage(aiThreadsUpdateMessageRequest = body)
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
use OpenAPI\Client\Model\AiThreadsUpdateMessageRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ThreadsApi(null, $config);

$body = (new AiThreadsUpdateMessageRequest())
    ->setMessageId("YOUR_MESSAGE_ID")
    ->setMessage((new AiThreadMessageLike())->setRole(AiThreadMessageLike::ROLE_USER)->setContent("Summarise the attached contract."));

$result = $api->aiThreadsUpdateMessage(ai_threads_update_message_request: $body);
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

body = DocspaceApiSdk::AiThreadsUpdateMessageRequest.new(
  message_id: 'YOUR_MESSAGE_ID',
  message: DocspaceApiSdk::AiThreadMessageLike.new(role: 'user', content: 'Summarise the attached contract.')
)

result = api.ai_threads_update_message(body)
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

let body = AiThreadsUpdateMessageRequest(
    messageId: "YOUR_MESSAGE_ID",
    message: AiThreadMessageLike(role: AiThreadMessageLike.Role.user, content: AiThreadMessageLikeContent.typeString("Summarise the attached contract."))
)

let result = try await AIThreadsApi.aiThreadsUpdateMessage(
    aiThreadsUpdateMessageRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiThreadMessageLikeRoleEnum,
    AiThreadsUpdateMessageRequest,
    Configuration,
    ThreadsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ThreadsApi(config);

    const body: AiThreadsUpdateMessageRequest = {
        messageId: "YOUR_MESSAGE_ID",
        message: { role: AiThreadMessageLikeRoleEnum.User, content: "Summarise the attached contract." },
    };

    const response = await api.aiThreadsUpdateMessage({
        aiThreadsUpdateMessageRequest: body,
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
| **200** | Confirms the replacement was stored. | [**AiSuccessResponse**](../../models/ai-success-response.md) | - |
| **400** | `messageId` is missing, the message is empty or has an unknown role, or its role differs from the stored message's. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | No message has this ID. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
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
