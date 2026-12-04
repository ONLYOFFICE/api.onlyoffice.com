# aiProfilesUpdate

> AiProfileMutationResult aiProfilesUpdate(AiProfile)

`PUT /api/2.0/ai/profiles/update`

Update a provider profile

Replaces a stored AI provider profile and returns it, re-checking name uniqueness and probing the credentials against the live provider again. The same two inputs are refused as on create - a private-network `baseUrl` and `providerType: external` - and the whole profile is overwritten by the one supplied rather than merged. On a portal running the AI gateway this answers 403, because profiles are managed centrally there. A profile that is bound to an action keeps that binding.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiProfile** | body | [**AiProfile**](../../models/ai-profile.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/profiles/update" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "00000000-0000-0000-0000-000000000000",
    "name": "OpenAI GPT-4o",
    "providerType": "openai",
    "baseUrl": "https://api.openai.com/v1",
    "modelId": "gpt-4o"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "id": "00000000-0000-0000-0000-000000000000",
  "name": "OpenAI GPT-4o",
  "providerType": "openai",
  "baseUrl": "https://api.openai.com/v1",
  "modelId": "gpt-4o"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/profiles/update", requestOptions)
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

var api = new ProfilesApi(config);

var body = new AiProfile(
    id: "00000000-0000-0000-0000-000000000000",
    name: "OpenAI GPT-4o",
    providerType: new AiProviderType(AiBuiltinProviderType.Openai),
    baseUrl: "https://api.openai.com/v1",
    modelId: "gpt-4o");

var result = await api.AiProfilesUpdateAsync(aiProfile: body);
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

	body := docspace_api_sdk.NewAiProfile(
		"00000000-0000-0000-0000-000000000000",
		"OpenAI GPT-4o",
		docspace_api_sdk.AiProviderType{AiBuiltinProviderType: docspace_api_sdk.AIBUILTINPROVIDERTYPE_OPENAI.Ptr()},
		"https://api.openai.com/v1",
		"gpt-4o",
	)

	result, _, err := client.AIProfilesAPI.
		AiProfilesUpdate(ctx).
		AiProfile(*body).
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
from docspace_api_sdk.api.ai.profiles_api import ProfilesApi
from docspace_api_sdk.models import (
    AiBuiltinProviderType,
    AiProfile,
    AiProviderType,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ProfilesApi(api_client)

    body = AiProfile(
        id="00000000-0000-0000-0000-000000000000",
        name="OpenAI GPT-4o",
        provider_type=AiProviderType(AiBuiltinProviderType.OPENAI),
        base_url="https://api.openai.com/v1",
        model_id="gpt-4o",
    )

    result = api.ai_profiles_update(ai_profile=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.ProfilesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        ProfilesApi api = new ProfilesApi(apiClient);

        AiProfile body = new AiProfile()
                .id("00000000-0000-0000-0000-000000000000")
                .name("OpenAI GPT-4o")
                .providerType(new AiProviderType())
                .baseUrl("https://api.openai.com/v1")
                .modelId("gpt-4o");

        AiProfileMutationResult result = api.aiProfilesUpdate(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIProfilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiProfile
import onlyoffice.docspace.api.sdk.models.AiProviderType

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIProfilesApi::class.java)

    val body = AiProfile(
        id = "00000000-0000-0000-0000-000000000000",
        name = "OpenAI GPT-4o",
        providerType = AiProviderType(),
        baseUrl = "https://api.openai.com/v1",
        modelId = "gpt-4o"
    )

    val response = api.aiProfilesUpdate(aiProfile = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\ProfilesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiBuiltinProviderType;
use OpenAPI\Client\Model\AiProfile;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ProfilesApi(null, $config);

$body = (new AiProfile())
    ->setId("00000000-0000-0000-0000-000000000000")
    ->setName("OpenAI GPT-4o")
    ->setProviderType(AiBuiltinProviderType::OPENAI)
    ->setBaseUrl("https://api.openai.com/v1")
    ->setModelId("gpt-4o");

$result = $api->aiProfilesUpdate(ai_profile: $body);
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

api = DocspaceApiSdk::AI::ProfilesApi.new

body = DocspaceApiSdk::AiProfile.new(
  id: '00000000-0000-0000-0000-000000000000',
  name: 'OpenAI GPT-4o',
  provider_type: DocspaceApiSdk::AiBuiltinProviderType::OPENAI,
  base_url: 'https://api.openai.com/v1',
  model_id: 'gpt-4o'
)

result = api.ai_profiles_update(body)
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

let body = AiProfile(
    id: "00000000-0000-0000-0000-000000000000",
    name: "OpenAI GPT-4o",
    providerType: AiProviderType.typeAiBuiltinProviderType(AiBuiltinProviderType.openai),
    baseUrl: "https://api.openai.com/v1",
    modelId: "gpt-4o"
)

let result = try await AIProfilesApi.aiProfilesUpdate(
    aiProfile: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiBuiltinProviderType,
    AiProfile,
    Configuration,
    ProfilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ProfilesApi(config);

    const body: AiProfile = {
        id: "00000000-0000-0000-0000-000000000000",
        name: "OpenAI GPT-4o",
        providerType: AiBuiltinProviderType.Openai,
        baseUrl: "https://api.openai.com/v1",
        modelId: "gpt-4o",
    };

    const response = await api.aiProfilesUpdate({ aiProfile: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The profile as sent, by its listed fields and its `key`, in `profile`, with `success: true`. A refusal answers 400 with `success: false` and the reason in `error`. | [**AiProfileMutationResult**](../../models/ai-profile-mutation-result.md) | - |
| **400** | `name` is missing or not a string, the provider URL is not a string, is malformed or points at a private network address, or `providerType` is `external` - these answer the plain `{ error }`. A key that holds characters that cannot travel in an HTTP header, and a profile the engine refuses (a name already taken, an unknown provider type, a key the provider refuses, an id that names no stored profile), answer with the profile result shape: `success: false` and an `error` naming the field. A body that is not valid JSON is refused with 400 as well. | [**aiProfilesCreate_400_response**](../../models/ai-profiles-create-400-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI profiles are read-only on this portal because they are managed by the AI gateway. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiProfileMutationResult**](../../models/ai-profile-mutation-result.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
