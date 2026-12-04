# aiOpenaiImagesGenerations

> Map aiOpenaiImagesGenerations(profileId, AiOpenaiImagesGenerationsRequest)

`POST /api/2.0/ai/openai/{profileId}/v1/images/generations`

OpenAI image generation passthrough

OpenAI-compatible image generation for the document editor's AI plugin, working as the chat-completions passthrough does: the profile named by `profileId` is resolved server-side, its credentials are attached, and the body reaches the provider as sent, except that a profile of the ONLYOFFICE provider gets a `metadata` object naming the entry the request is billed to added to a JSON body. The documented OpenAI fields are checked first - a body sent as JSON has to be a JSON object, `prompt` a non-empty string, `n` a positive integer, `model`, `size`, `quality`, `style` and `response_format` strings when present - and a body failing that answers 400 instead of whatever the provider would have made of it; fields outside that set are passed on untouched. The provider's 4xx status and body are relayed, so its 429 and its own error envelope surface as they stand; a 5xx is replaced by a fixed 502 envelope with only its status named in the server log. That holds while the status line is still to be sent: when the provider has sent no headers 20 seconds after the request arrived, the call answers 200 with a JSON content type and whitespace that keeps the connection alive, and the outcome follows in the body - the provider's own body for a 2xx or a 4xx, the fixed error envelope for a 5xx or a provider that could not be reached - so a client has to read `error` from a 200 as well. A body larger than this route accepts is refused before it is forwarded, and so is a body sent as JSON that is larger than 2 MB: the documented fields of such a body are not checked, so it is not relayed either. A client disconnect aborts the provider call.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **profileId** | path | **String** | The AI provider profile identifier. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **AiOpenaiImagesGenerationsRequest** | body | **Map** | An OpenAI image-generation request, forwarded to the provider as sent once its documented fields pass a type check. The shape is the provider's, not this API's, and the credentials come from the profile in the path. For a profile of the ONLYOFFICE provider the service adds `metadata` to a JSON body. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/openai/00000000-0000-0000-0000-000000000000/v1/images/generations" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/openai/00000000-0000-0000-0000-000000000000/v1/images/generations", requestOptions)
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

var result = await api.AiOpenaiImagesGenerationsAsync(
    profileId: "00000000-0000-0000-0000-000000000000",
    aiOpenaiImagesGenerationsRequest: body);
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
		AiOpenaiImagesGenerations(ctx, "00000000-0000-0000-0000-000000000000").
		AiOpenaiImagesGenerationsRequest(body).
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

    result = api.ai_openai_images_generations(
        profile_id="00000000-0000-0000-0000-000000000000",
        ai_openai_images_generations_request=body,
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

        Map<String, Object> result = api.aiOpenaiImagesGenerations("00000000-0000-0000-0000-000000000000", body);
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

    val response = api.aiOpenaiImagesGenerations(
        profileId = "00000000-0000-0000-0000-000000000000",
        aiOpenaiImagesGenerationsRequest = body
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

$result = $api->aiOpenaiImagesGenerations(
    profile_id: "00000000-0000-0000-0000-000000000000",
    ai_openai_images_generations_request: $body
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

result = api.ai_openai_images_generations('00000000-0000-0000-0000-000000000000', body)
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

let result = try await AIOpenAIPassthroughApi.aiOpenaiImagesGenerations(
    profileId: "00000000-0000-0000-0000-000000000000",
    aiOpenaiImagesGenerationsRequest: body,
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

    const response = await api.aiOpenaiImagesGenerations({
        profileId: "00000000-0000-0000-0000-000000000000",
        aiOpenaiImagesGenerationsRequest: body,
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
| **400** | A body sent as JSON is not a JSON object (it does not parse, or is an array or a scalar), `prompt` is missing or empty, `n` is not a positive integer, or a documented string field has another type. Relayed from the AI service as well, when `profileId` is not a UUID. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | Relayed from the AI service, which refused to read the profile: AI is disabled for this portal or the caller is a guest. | [**aiOpenaiImagesGenerations_403_response**](../../models/ai-openai-images-generations-403-response.md) | - |
| **404** | No profile with this identifier exists for the caller. | [**aiOpenaiImagesGenerations_403_response**](../../models/ai-openai-images-generations-403-response.md) | - |
| **413** | The request body is larger than this route accepts: 100 MB, 28 MB for the ONLYOFFICE provider, and 2 MB for a body sent as JSON, which carries a prompt and its options only. | [**aiOpenaiChatCompletions_400_response**](../../models/ai-openai-chat-completions-400-response.md) | - |
| **429** | Relayed verbatim from the AI provider, which is rate-limiting this portal's key. | [**aiOpenaiImagesGenerations_403_response**](../../models/ai-openai-images-generations-403-response.md) | - |
| **500** | The profile could not be read (a timeout, a dropped connection) or another failure occurred; the detail is in the server log. | [**aiOpenaiImagesGenerations_403_response**](../../models/ai-openai-images-generations-403-response.md) | - |
| **502** | The provider, or the hop in front of it, failed or answered a 5xx; the failure, or the status of that answer without its body, is in the server log. | [**aiOpenaiImagesGenerations_403_response**](../../models/ai-openai-images-generations-403-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**aiOpenaiImagesGenerations_403_response**](../../models/ai-openai-images-generations-403-response.md) | - |

## Return type

**Map**

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
