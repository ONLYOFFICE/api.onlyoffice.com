# aiThreadsOpenOrCreate

> AiOpenOrCreateResult aiThreadsOpenOrCreate(AiThreadsOpenOrCreateRequest)

`POST /api/2.0/ai/threads/open-or-create`

Open or create

Opens a chat thread and returns it with its history, or creates one whose title is generated from the first message supplied in the request. That first message is not persisted: follow up with `POST api/2.0/ai/threads/append-user-message` to store it, or start the round directly with `POST api/2.0/ai/ai/send-with-stream`. Unlike `create` this takes a whole resolved `profile` object rather than an ID, and a request without one answers 404 because no model could be bound. A supplied `entityId` has to be a room the caller can open. Creating a thread in an AI project is refused as `POST api/2.0/ai/threads/create` refuses it: 403 for a caller who may not chat in the project, 409 while its model is unavailable. A thread created in an AI project belongs to that project and is listed for it alone; one created anywhere else joins the caller's one list, whatever the `entityId` names.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiThreadsOpenOrCreateRequest** | body | [**AiThreadsOpenOrCreateRequest**](../../models/ai-threads-open-or-create-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/threads/open-or-create" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "profile": {
      "id": "00000000-0000-0000-0000-000000000000",
      "name": "OpenAI GPT-4o",
      "providerType": "openai",
      "baseUrl": "https://api.openai.com/v1",
      "modelId": "gpt-4o"
    },
    "profileId": "YOUR_PROFILE_ID",
    "firstMessage": {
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
  "profile": {
    "id": "00000000-0000-0000-0000-000000000000",
    "name": "OpenAI GPT-4o",
    "providerType": "openai",
    "baseUrl": "https://api.openai.com/v1",
    "modelId": "gpt-4o"
  },
  "profileId": "YOUR_PROFILE_ID",
  "firstMessage": {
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

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/threads/open-or-create", requestOptions)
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

var body = new AiThreadsOpenOrCreateRequest(
    profile: new AiProfile(id: "00000000-0000-0000-0000-000000000000", name: "OpenAI GPT-4o", providerType: new AiProviderType(AiBuiltinProviderType.Openai), baseUrl: "https://api.openai.com/v1", modelId: "gpt-4o"),
    profileId: "YOUR_PROFILE_ID",
    firstMessage: new AiThreadMessageLike(role: AiThreadMessageLike.RoleEnum.User, content: new AiThreadMessageLikeContent("Summarise the attached contract.")));

var result = await api.AiThreadsOpenOrCreateAsync(aiThreadsOpenOrCreateRequest: body);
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

	body := docspace_api_sdk.NewAiThreadsOpenOrCreateRequest(
		*docspace_api_sdk.NewAiProfile("00000000-0000-0000-0000-000000000000", "OpenAI GPT-4o", docspace_api_sdk.AiProviderType{AiBuiltinProviderType: docspace_api_sdk.AIBUILTINPROVIDERTYPE_OPENAI.Ptr()}, "https://api.openai.com/v1", "gpt-4o"),
		"YOUR_PROFILE_ID",
		*docspace_api_sdk.NewAiThreadMessageLike("user", docspace_api_sdk.AiThreadMessageLikeContent{String: docspace_api_sdk.PtrString("Summarise the attached contract.")}),
	)

	result, _, err := client.AIThreadsAPI.
		AiThreadsOpenOrCreate(ctx).
		AiThreadsOpenOrCreateRequest(*body).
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
    AiThreadMessageLike,
    AiThreadMessageLikeContent,
    AiThreadsOpenOrCreateRequest,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ThreadsApi(api_client)

    body = AiThreadsOpenOrCreateRequest(
        profile=AiProfile(id="00000000-0000-0000-0000-000000000000", name="OpenAI GPT-4o", provider_type=AiProviderType(AiBuiltinProviderType.OPENAI), base_url="https://api.openai.com/v1", model_id="gpt-4o"),
        profile_id="YOUR_PROFILE_ID",
        first_message=AiThreadMessageLike(role="user", content=AiThreadMessageLikeContent("Summarise the attached contract.")),
    )

    result = api.ai_threads_open_or_create(ai_threads_open_or_create_request=body)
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

        AiThreadsOpenOrCreateRequest body = new AiThreadsOpenOrCreateRequest()
                .profile(new AiProfile().id("00000000-0000-0000-0000-000000000000").name("OpenAI GPT-4o").providerType(new AiProviderType()).baseUrl("https://api.openai.com/v1").modelId("gpt-4o"))
                .profileId("YOUR_PROFILE_ID")
                .firstMessage(new AiThreadMessageLike().role(AiThreadMessageLike.RoleEnum.USER).content(new AiThreadMessageLikeContent()));

        AiOpenOrCreateResult result = api.aiThreadsOpenOrCreate(body);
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
import onlyoffice.docspace.api.sdk.models.AiThreadMessageLike
import onlyoffice.docspace.api.sdk.models.AiThreadMessageLikeContent
import onlyoffice.docspace.api.sdk.models.AiThreadsOpenOrCreateRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIThreadsApi::class.java)

    val body = AiThreadsOpenOrCreateRequest(
        profile = AiProfile(id = "00000000-0000-0000-0000-000000000000", name = "OpenAI GPT-4o", providerType = AiProviderType(), baseUrl = "https://api.openai.com/v1", modelId = "gpt-4o"),
        profileId = "YOUR_PROFILE_ID",
        firstMessage = AiThreadMessageLike(role = AiThreadMessageLike.Role.user, content = AiThreadMessageLikeContent())
    )

    val response = api.aiThreadsOpenOrCreate(aiThreadsOpenOrCreateRequest = body)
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
use OpenAPI\Client\Model\AiThreadMessageLike;
use OpenAPI\Client\Model\AiThreadsOpenOrCreateRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ThreadsApi(null, $config);

$body = (new AiThreadsOpenOrCreateRequest())
    ->setProfile((new AiProfile())->setId("00000000-0000-0000-0000-000000000000")->setName("OpenAI GPT-4o")->setProviderType(AiBuiltinProviderType::OPENAI)->setBaseUrl("https://api.openai.com/v1")->setModelId("gpt-4o"))
    ->setProfileId("YOUR_PROFILE_ID")
    ->setFirstMessage((new AiThreadMessageLike())->setRole(AiThreadMessageLike::ROLE_USER)->setContent("Summarise the attached contract."));

$result = $api->aiThreadsOpenOrCreate(ai_threads_open_or_create_request: $body);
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

body = DocspaceApiSdk::AiThreadsOpenOrCreateRequest.new(
  profile: DocspaceApiSdk::AiProfile.new(id: '00000000-0000-0000-0000-000000000000', name: 'OpenAI GPT-4o', provider_type: DocspaceApiSdk::AiBuiltinProviderType::OPENAI, base_url: 'https://api.openai.com/v1', model_id: 'gpt-4o'),
  profile_id: 'YOUR_PROFILE_ID',
  first_message: DocspaceApiSdk::AiThreadMessageLike.new(role: 'user', content: 'Summarise the attached contract.')
)

result = api.ai_threads_open_or_create(body)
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

let body = AiThreadsOpenOrCreateRequest(
    profile: AiProfile(id: "00000000-0000-0000-0000-000000000000", name: "OpenAI GPT-4o", providerType: AiProviderType.typeAiBuiltinProviderType(AiBuiltinProviderType.openai), baseUrl: "https://api.openai.com/v1", modelId: "gpt-4o"),
    profileId: "YOUR_PROFILE_ID",
    firstMessage: AiThreadMessageLike(role: AiThreadMessageLike.Role.user, content: AiThreadMessageLikeContent.typeString("Summarise the attached contract."))
)

let result = try await AIThreadsApi.aiThreadsOpenOrCreate(
    aiThreadsOpenOrCreateRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiBuiltinProviderType,
    AiThreadMessageLikeRoleEnum,
    AiThreadsOpenOrCreateRequest,
    Configuration,
    ThreadsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ThreadsApi(config);

    const body: AiThreadsOpenOrCreateRequest = {
        profile: { id: "00000000-0000-0000-0000-000000000000", name: "OpenAI GPT-4o", providerType: AiBuiltinProviderType.Openai, baseUrl: "https://api.openai.com/v1", modelId: "gpt-4o" },
        profileId: "YOUR_PROFILE_ID",
        firstMessage: { role: AiThreadMessageLikeRoleEnum.User, content: "Summarise the attached contract." },
    };

    const response = await api.aiThreadsOpenOrCreate({
        aiThreadsOpenOrCreateRequest: body,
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
| **200** | The thread that was opened or created, with its prior messages. A created one carries the generated title. | [**AiOpenOrCreateResult**](../../models/ai-open-or-create-result.md) | - |
| **400** | The request body or query is malformed, or a required value is missing. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The `entityId` names a room the caller cannot open, no live AI profile is bound to it, or the `profile` carries no `id` of a stored profile. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **409** | No `threadId` was sent and `entityId` names an AI project whose model is gone or cannot chat. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiOpenOrCreateResult**](../../models/ai-open-or-create-result.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
