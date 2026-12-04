# aiSend

> AiThreadMessageLike aiSend(AiSendRequest)

`POST /api/2.0/ai/ai/send`

Run an AI action

Runs one AI action and returns the whole answer as a single JSON document. The model is the profile bound to `actionType`, falling back to the `Default` assignment slot, so this operation accepts no `profileId` of its own. `actionType` has to be a known action and `userMessage` has to carry text or an attachment, or the call answers 400 before anything runs. Nothing is persisted - no thread is opened, no message is stored and no title is generated - which makes it the one to use for a stand-alone completion rather than for a conversation. `contextEntityId` is the folder or room the caller is in and sets the location of the round; `entityId` is the AI project the chat runs in, and is omitted outside a project. For a conversation that keeps its history, use `POST api/2.0/ai/ai/send-with-stream` instead. The skills of the Instructions rooms in `actionArgs.contextRooms` are read again for the round, so the list only has to name the rooms; when `entityId` names an AI project, the project's own linked rooms replace `actionArgs.contextRooms` and `actionArgs.knowledgeRooms`, and its model replaces `profileId`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiSendRequest** | body | [**AiSendRequest**](../../models/ai-send-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/ai/send" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "actionType": "Default",
    "userMessage": {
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
  "actionType": "Default",
  "userMessage": {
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

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/ai/send", requestOptions)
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

var body = new AiSendRequest(
    actionType: AiActionType.Default,
    userMessage: new AiThreadMessageLike(role: AiThreadMessageLike.RoleEnum.User, content: new AiThreadMessageLikeContent("Summarise the attached contract.")));

var result = await api.AiSendAsync(aiSendRequest: body);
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

	body := docspace_api_sdk.NewAiSendRequest(
		docspace_api_sdk.AIACTIONTYPE_DEFAULT,
		*docspace_api_sdk.NewAiThreadMessageLike("user", docspace_api_sdk.AiThreadMessageLikeContent{String: docspace_api_sdk.PtrString("Summarise the attached contract.")}),
	)

	result, _, err := client.AIAIAPI.
		AiSend(ctx).
		AiSendRequest(*body).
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
from docspace_api_sdk.models import (
    AiActionType,
    AiSendRequest,
    AiThreadMessageLike,
    AiThreadMessageLikeContent,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AIApi(api_client)

    body = AiSendRequest(
        action_type=AiActionType.DEFAULT,
        user_message=AiThreadMessageLike(role="user", content=AiThreadMessageLikeContent("Summarise the attached contract.")),
    )

    result = api.ai_send(ai_send_request=body)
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

        AiSendRequest body = new AiSendRequest()
                .actionType(AiActionType.DEFAULT)
                .userMessage(new AiThreadMessageLike().role(AiThreadMessageLike.RoleEnum.USER).content(new AiThreadMessageLikeContent()));

        AiThreadMessageLike result = api.aiSend(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAIApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiActionType
import onlyoffice.docspace.api.sdk.models.AiSendRequest
import onlyoffice.docspace.api.sdk.models.AiThreadMessageLike
import onlyoffice.docspace.api.sdk.models.AiThreadMessageLikeContent

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAIApi::class.java)

    val body = AiSendRequest(
        actionType = AiActionType.Default,
        userMessage = AiThreadMessageLike(role = AiThreadMessageLike.Role.user, content = AiThreadMessageLikeContent())
    )

    val response = api.aiSend(aiSendRequest = body)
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
use OpenAPI\Client\Model\AiActionType;
use OpenAPI\Client\Model\AiSendRequest;
use OpenAPI\Client\Model\AiThreadMessageLike;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AIApi(null, $config);

$body = (new AiSendRequest())
    ->setActionType(AiActionType::_DEFAULT)
    ->setUserMessage((new AiThreadMessageLike())->setRole(AiThreadMessageLike::ROLE_USER)->setContent("Summarise the attached contract."));

$result = $api->aiSend(ai_send_request: $body);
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

body = DocspaceApiSdk::AiSendRequest.new(
  action_type: DocspaceApiSdk::AiActionType::DEFAULT,
  user_message: DocspaceApiSdk::AiThreadMessageLike.new(role: 'user', content: 'Summarise the attached contract.')
)

result = api.ai_send(body)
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

let body = AiSendRequest(
    actionType: AiActionType._default,
    userMessage: AiThreadMessageLike(role: AiThreadMessageLike.Role.user, content: AiThreadMessageLikeContent.typeString("Summarise the attached contract."))
)

let result = try await AIApi.aiSend(aiSendRequest: body, apiConfiguration: config)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AIApi,
    AiActionType,
    AiSendRequest,
    AiThreadMessageLikeRoleEnum,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AIApi(config);

    const body: AiSendRequest = {
        actionType: AiActionType.Default,
        userMessage: { role: AiThreadMessageLikeRoleEnum.User, content: "Summarise the attached contract." },
    };

    const response = await api.aiSend({ aiSendRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The assistant's reply as one message. Nothing was persisted. | [**AiThreadMessageLike**](../../models/ai-thread-message-like.md) | - |
| **400** | `actionType` is missing or unknown, `userMessage` carries neither text nor an attachment, or `entityId` or `contextEntityId` is neither a string nor null (`<field> must be a string`). Inside an AI project, a model the round would run on (the project's, else the portal's Chat binding) that no profile carries any more (removed, or restricted out of the catalogue) answers `unknown profileId: <id>` with `code: projectModelUnavailable`. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **409** | `entityId` names an AI project with no model configured, or whose model cannot chat (`code: projectModelUnavailable`). | [**aiSend_409_response**](../../models/ai-send-409-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiThreadMessageLike**](../../models/ai-thread-message-like.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
