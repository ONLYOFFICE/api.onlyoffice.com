# aiThreadsRegenerateTitle

> aiThreadsRegenerateTitle_200_response aiThreadsRegenerateTitle(AiThreadsRegenerateTitleRequest)

`POST /api/2.0/ai/threads/regenerate-title`

Regenerate title

Asks the model to produce a title from the thread's first user message, stores it, and returns the new title. Both `threadId` and a `profile` object are required; a thread with no user message yet has nothing to title and fails. Only the `id` of the `profile` is read: the model runs on the profile stored under it, so an object without an `id`, or one whose `id` names no stored profile, answers 404. This costs a model call, unlike `POST api/2.0/ai/threads/rename`, which just stores the string it is given. An `entityMeta` sent with the request is only read for its `entityId` hint - the source itself is resolved server-side under the caller's credentials, so a client cannot attribute the call to somebody else's room.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiThreadsRegenerateTitleRequest** | body | [**AiThreadsRegenerateTitleRequest**](../../models/ai-threads-regenerate-title-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/threads/regenerate-title" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "threadId": "YOUR_THREAD_ID",
    "profile": {
      "id": "00000000-0000-0000-0000-000000000000",
      "name": "OpenAI GPT-4o",
      "providerType": "openai",
      "baseUrl": "https://api.openai.com/v1",
      "modelId": "gpt-4o"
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
  "profile": {
    "id": "00000000-0000-0000-0000-000000000000",
    "name": "OpenAI GPT-4o",
    "providerType": "openai",
    "baseUrl": "https://api.openai.com/v1",
    "modelId": "gpt-4o"
  }
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/threads/regenerate-title", requestOptions)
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

var body = new AiThreadsRegenerateTitleRequest(
    threadId: "YOUR_THREAD_ID",
    profile: new AiProfile(id: "00000000-0000-0000-0000-000000000000", name: "OpenAI GPT-4o", providerType: new AiProviderType(AiBuiltinProviderType.Openai), baseUrl: "https://api.openai.com/v1", modelId: "gpt-4o"));

var result = await api.AiThreadsRegenerateTitleAsync(aiThreadsRegenerateTitleRequest: body);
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

	body := docspace_api_sdk.NewAiThreadsRegenerateTitleRequest(
		"YOUR_THREAD_ID",
		*docspace_api_sdk.NewAiProfile("00000000-0000-0000-0000-000000000000", "OpenAI GPT-4o", docspace_api_sdk.AiProviderType{AiBuiltinProviderType: docspace_api_sdk.AIBUILTINPROVIDERTYPE_OPENAI.Ptr()}, "https://api.openai.com/v1", "gpt-4o"),
	)

	result, _, err := client.AIThreadsAPI.
		AiThreadsRegenerateTitle(ctx).
		AiThreadsRegenerateTitleRequest(*body).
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
    AiBuiltinProviderType,
    AiProfile,
    AiProviderType,
    AiThreadsRegenerateTitleRequest,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ThreadsApi(api_client)

    body = AiThreadsRegenerateTitleRequest(
        thread_id="YOUR_THREAD_ID",
        profile=AiProfile(id="00000000-0000-0000-0000-000000000000", name="OpenAI GPT-4o", provider_type=AiProviderType(AiBuiltinProviderType.OPENAI), base_url="https://api.openai.com/v1", model_id="gpt-4o"),
    )

    result = api.ai_threads_regenerate_title(ai_threads_regenerate_title_request=body)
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

        AiThreadsRegenerateTitleRequest body = new AiThreadsRegenerateTitleRequest()
                .threadId("YOUR_THREAD_ID")
                .profile(new AiProfile().id("00000000-0000-0000-0000-000000000000").name("OpenAI GPT-4o").providerType(new AiProviderType()).baseUrl("https://api.openai.com/v1").modelId("gpt-4o"));

        AiThreadsRegenerateTitle200Response result = api.aiThreadsRegenerateTitle(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIThreadsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiProfile
import onlyoffice.docspace.api.sdk.models.AiProviderType
import onlyoffice.docspace.api.sdk.models.AiThreadsRegenerateTitleRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIThreadsApi::class.java)

    val body = AiThreadsRegenerateTitleRequest(
        threadId = "YOUR_THREAD_ID",
        profile = AiProfile(id = "00000000-0000-0000-0000-000000000000", name = "OpenAI GPT-4o", providerType = AiProviderType(), baseUrl = "https://api.openai.com/v1", modelId = "gpt-4o")
    )

    val response = api.aiThreadsRegenerateTitle(aiThreadsRegenerateTitleRequest = body)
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
use OpenAPI\Client\Model\AiBuiltinProviderType;
use OpenAPI\Client\Model\AiProfile;
use OpenAPI\Client\Model\AiThreadsRegenerateTitleRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ThreadsApi(null, $config);

$body = (new AiThreadsRegenerateTitleRequest())
    ->setThreadId("YOUR_THREAD_ID")
    ->setProfile((new AiProfile())->setId("00000000-0000-0000-0000-000000000000")->setName("OpenAI GPT-4o")->setProviderType(AiBuiltinProviderType::OPENAI)->setBaseUrl("https://api.openai.com/v1")->setModelId("gpt-4o"));

$result = $api->aiThreadsRegenerateTitle(ai_threads_regenerate_title_request: $body);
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

body = DocspaceApiSdk::AiThreadsRegenerateTitleRequest.new(
  thread_id: 'YOUR_THREAD_ID',
  profile: DocspaceApiSdk::AiProfile.new(id: '00000000-0000-0000-0000-000000000000', name: 'OpenAI GPT-4o', provider_type: DocspaceApiSdk::AiBuiltinProviderType::OPENAI, base_url: 'https://api.openai.com/v1', model_id: 'gpt-4o')
)

result = api.ai_threads_regenerate_title(body)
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

let body = AiThreadsRegenerateTitleRequest(
    threadId: "YOUR_THREAD_ID",
    profile: AiProfile(id: "00000000-0000-0000-0000-000000000000", name: "OpenAI GPT-4o", providerType: AiProviderType.typeAiBuiltinProviderType(AiBuiltinProviderType.openai), baseUrl: "https://api.openai.com/v1", modelId: "gpt-4o")
)

let result = try await AIThreadsApi.aiThreadsRegenerateTitle(
    aiThreadsRegenerateTitleRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiBuiltinProviderType,
    AiThreadsRegenerateTitleRequest,
    Configuration,
    ThreadsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ThreadsApi(config);

    const body: AiThreadsRegenerateTitleRequest = {
        threadId: "YOUR_THREAD_ID",
        profile: { id: "00000000-0000-0000-0000-000000000000", name: "OpenAI GPT-4o", providerType: AiBuiltinProviderType.Openai, baseUrl: "https://api.openai.com/v1", modelId: "gpt-4o" },
    };

    const response = await api.aiThreadsRegenerateTitle({
        aiThreadsRegenerateTitleRequest: body,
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
| **200** | The newly generated title, already stored on the thread. | [**aiThreadsRegenerateTitle_200_response**](../../models/ai-threads-regenerate-title-200-response.md) | - |
| **400** | `threadId` is missing. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The `profile` carries no `id`, or no stored profile has it. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**aiThreadsRegenerateTitle_200_response**](../../models/ai-threads-regenerate-title-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
