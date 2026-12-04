# aiProfilesCreate

> AiProfileMutationResult aiProfilesCreate(AiCreateProfileInput)

`POST /api/2.0/ai/profiles/create`

Create a provider profile

Creates an AI provider profile - the endpoint, credentials and model that a chat round runs on - and returns it. The name has to be unique, the credentials are probed against the live provider before anything is stored, and the portal's first profile also takes the `Default` assignment slot. Two inputs are refused outright: a `baseUrl` pointing at a private network address, and `providerType: external`, which delegates transport to the host application and therefore cannot work for a profile the server manages. On a portal running the AI gateway, profiles are managed centrally and this operation answers 403.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiCreateProfileInput** | body | [**AiCreateProfileInput**](../../models/ai-create-profile-input.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/profiles/create" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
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
  "name": "OpenAI GPT-4o",
  "providerType": "openai",
  "baseUrl": "https://api.openai.com/v1",
  "modelId": "gpt-4o"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/profiles/create", requestOptions)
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

var body = new AiCreateProfileInput(
    name: "OpenAI GPT-4o",
    providerType: new AiProviderType(AiBuiltinProviderType.Openai),
    baseUrl: "https://api.openai.com/v1",
    modelId: "gpt-4o");

var result = await api.AiProfilesCreateAsync(aiCreateProfileInput: body);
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

	body := docspace_api_sdk.NewAiCreateProfileInput(
		"OpenAI GPT-4o",
		docspace_api_sdk.AiProviderType{AiBuiltinProviderType: docspace_api_sdk.AIBUILTINPROVIDERTYPE_OPENAI.Ptr()},
		"https://api.openai.com/v1",
		"gpt-4o",
	)

	result, _, err := client.AIProfilesAPI.
		AiProfilesCreate(ctx).
		AiCreateProfileInput(*body).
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
    AiCreateProfileInput,
    AiProviderType,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ProfilesApi(api_client)

    body = AiCreateProfileInput(
        name="OpenAI GPT-4o",
        provider_type=AiProviderType(AiBuiltinProviderType.OPENAI),
        base_url="https://api.openai.com/v1",
        model_id="gpt-4o",
    )

    result = api.ai_profiles_create(ai_create_profile_input=body)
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

        AiCreateProfileInput body = new AiCreateProfileInput()
                .name("OpenAI GPT-4o")
                .providerType(new AiProviderType())
                .baseUrl("https://api.openai.com/v1")
                .modelId("gpt-4o");

        AiProfileMutationResult result = api.aiProfilesCreate(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIProfilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiCreateProfileInput
import onlyoffice.docspace.api.sdk.models.AiProviderType

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIProfilesApi::class.java)

    val body = AiCreateProfileInput(
        name = "OpenAI GPT-4o",
        providerType = AiProviderType(),
        baseUrl = "https://api.openai.com/v1",
        modelId = "gpt-4o"
    )

    val response = api.aiProfilesCreate(aiCreateProfileInput = body)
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
use OpenAPI\Client\Model\AiCreateProfileInput;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ProfilesApi(null, $config);

$body = (new AiCreateProfileInput())
    ->setName("OpenAI GPT-4o")
    ->setProviderType(AiBuiltinProviderType::OPENAI)
    ->setBaseUrl("https://api.openai.com/v1")
    ->setModelId("gpt-4o");

$result = $api->aiProfilesCreate(ai_create_profile_input: $body);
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

body = DocspaceApiSdk::AiCreateProfileInput.new(
  name: 'OpenAI GPT-4o',
  provider_type: DocspaceApiSdk::AiBuiltinProviderType::OPENAI,
  base_url: 'https://api.openai.com/v1',
  model_id: 'gpt-4o'
)

result = api.ai_profiles_create(body)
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

let body = AiCreateProfileInput(
    name: "OpenAI GPT-4o",
    providerType: AiProviderType.typeAiBuiltinProviderType(AiBuiltinProviderType.openai),
    baseUrl: "https://api.openai.com/v1",
    modelId: "gpt-4o"
)

let result = try await AIProfilesApi.aiProfilesCreate(
    aiCreateProfileInput: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiBuiltinProviderType,
    AiCreateProfileInput,
    Configuration,
    ProfilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ProfilesApi(config);

    const body: AiCreateProfileInput = {
        name: "OpenAI GPT-4o",
        providerType: AiBuiltinProviderType.Openai,
        baseUrl: "https://api.openai.com/v1",
        modelId: "gpt-4o",
    };

    const response = await api.aiProfilesCreate({ aiCreateProfileInput: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The created profile in `profile`, by its listed fields and its `key`, with `success: true`. A refusal answers 400 with `success: false` and the reason in `error`. | [**AiProfileMutationResult**](../../models/ai-profile-mutation-result.md) | - |
| **400** | `name` is missing or not a string, the provider URL is not a string, is malformed or points at a private network address, or `providerType` is `external` - these answer the plain `{ error }`. A key that holds characters that cannot travel in an HTTP header, and a profile the engine refuses (a name already taken, an unknown provider type, a key the provider refuses), answer with the profile result shape: `success: false` and an `error` naming the field. A body that is not valid JSON is refused with 400 as well. | [**aiProfilesCreate_400_response**](../../models/ai-profiles-create-400-response.md) | - |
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
