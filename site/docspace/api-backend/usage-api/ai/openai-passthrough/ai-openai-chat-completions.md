# aiOpenaiChatCompletions

> Map aiOpenaiChatCompletions(profileId, AiOpenaiChatCompletionsRequest)

`POST /api/2.0/ai/openai/{profileId}/v1/chat/completions`

OpenAI chat completions passthrough

OpenAI-compatible chat completions for the document editor's AI plugin. The profile is resolved server-side, its credentials are attached, and the body is forwarded to the provider as sent - the payload is owned by the plugin's SDK on one end and the provider on the other - with two exceptions: a JSON body which names no `model` gets the profile's model filled in (a `model` the body carries wins), and for a profile of the ONLYOFFICE provider a `metadata` object naming the entry the round is billed to is added, and a streaming body of up to 2 MB that carries no prompt-cache breakpoints gets them placed in its `messages`. The provider's 4xx answers are relayed with their status and body, so a 429 and the provider's own error envelope surface as they stand; a 5xx from the provider or from the hop in front of it is not relayed - the server log names its status, not its body, and the call answers a fixed 502 envelope. That holds while the status line is still to be sent. A request with `stream: true` whose provider has sent no headers 10 seconds after the request arrived is answered 200 as an event stream kept alive with comment lines; whatever the provider answers after that other than a stream - a 4xx, a 5xx, no answer at all - arrives as one error event of that stream, a 4xx with the provider's own envelope and anything else with a generic one. A client disconnect cancels the provider call.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **profileId** | path | **String** | The AI provider profile identifier. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **AiOpenaiChatCompletionsRequest** | body | **Map** | An OpenAI Chat Completions request, forwarded to the provider as sent. The shape is the provider's, not this API's, so consult the provider's own reference. The credentials come from the profile in the path and must not be sent here; the profile's model is used when the body names none, and a `model` in the body takes precedence. For a profile of the ONLYOFFICE provider the service adds `metadata` and, to a streaming body, prompt-cache breakpoints. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/openai/00000000-0000-0000-0000-000000000000/v1/chat/completions" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/openai/00000000-0000-0000-0000-000000000000/v1/chat/completions", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.AI;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new OpenAIPassthroughApi(config);

var body = new Dictionary<string, Object>();

var result = await api.AiOpenaiChatCompletionsAsync(
    profileId: "00000000-0000-0000-0000-000000000000",
    aiOpenaiChatCompletionsRequest: body);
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

	body := map[string]*interface{}{}

	result, _, err := client.AIOpenAIPassthroughAPI.
		AiOpenaiChatCompletions(ctx, "00000000-0000-0000-0000-000000000000").
		AiOpenaiChatCompletionsRequest(body).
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
from docspace_api_sdk.api.ai.open_ai_passthrough_api import OpenAIPassthroughApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = OpenAIPassthroughApi(api_client)

    body = {}

    result = api.ai_openai_chat_completions(
        profile_id="00000000-0000-0000-0000-000000000000",
        ai_openai_chat_completions_request=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.OpenAIPassthroughApi;
import org.openapitools.client.auth.HttpBearerAuth;

import java.util.HashMap;
import java.util.Map;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        OpenAIPassthroughApi api = new OpenAIPassthroughApi(apiClient);

        Map<String, Object> body = new HashMap<>();

        Map<String, Object> result = api.aiOpenaiChatCompletions("00000000-0000-0000-0000-000000000000", body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIOpenAIPassthroughApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIOpenAIPassthroughApi::class.java)

    val body = emptyMap<String, Any?>()

    val response = api.aiOpenaiChatCompletions(
        profileId = "00000000-0000-0000-0000-000000000000",
        aiOpenaiChatCompletionsRequest = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\OpenAIPassthroughApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new OpenAIPassthroughApi(null, $config);

$body = new stdClass();

$result = $api->aiOpenaiChatCompletions(
    profile_id: "00000000-0000-0000-0000-000000000000",
    ai_openai_chat_completions_request: $body
);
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

api = DocspaceApiSdk::AI::OpenAIPassthroughApi.new

body = {}

result = api.ai_openai_chat_completions('00000000-0000-0000-0000-000000000000', body)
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

let body: [String: JSONValue?] = [:]

let result = try await AIOpenAIPassthroughApi.aiOpenaiChatCompletions(
    profileId: "00000000-0000-0000-0000-000000000000",
    aiOpenaiChatCompletionsRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    OpenAIPassthroughApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new OpenAIPassthroughApi(config);

    const body: { [key: string]: any | null; } = {};

    const response = await api.aiOpenaiChatCompletions({
        profileId: "00000000-0000-0000-0000-000000000000",
        aiOpenaiChatCompletionsRequest: body,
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
| **200** | The provider's own response, relayed with its status and content type (a 5xx excepted). | **Map** | - |
| **400** | Relayed from the provider, which refused the request body, or from the AI service, which refused a `profileId` that is not a UUID. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | Relayed from the AI service, which refused to read the profile: AI is disabled for this portal or the caller is a guest. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **404** | No profile with this identifier exists for the caller. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **413** | The request body is larger than this route accepts. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **429** | Relayed verbatim from the AI provider, which is rate-limiting this portal's key. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **500** | The profile could not be read (a timeout, a dropped connection) or another failure occurred; the detail is in the server log. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **502** | The provider, or the hop in front of it, failed or answered a 5xx; the failure, or the status of that answer without its body, is in the server log. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |

## Return type

**Map**

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
