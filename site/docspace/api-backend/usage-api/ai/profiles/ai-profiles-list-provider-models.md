# aiProfilesListProviderModels

> List aiProfilesListProviderModels(AiProfilesListProviderModelsRequest)

`POST /api/2.0/ai/profiles/list-provider-models`

List provider models

Lists the models an endpoint offers for credentials supplied in the request, before any profile exists - this is what a provider-setup form calls to fill its model picker. `providerType` and `baseUrl` are both required, and a 400 for either names the offending input in a `field` member so the form can highlight it; a `providerType` the service has no provider for is refused with 400 as well, and so are a `baseUrl` pointing at a private network address and an `apiKey` with characters that cannot travel in an HTTP header (anything outside printable ASCII), since no provider could ever accept it. For `providerType: onlyoffice` the answer comes from the portal gateway's catalogue, which carries richer capability data than the provider's own listing and matches what `GET api/2.0/ai/profiles/list` reports; a portal without that gateway falls back to asking the provider. A provider that is unreachable or broken is reported as 502, and one that rejects the key as 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiProfilesListProviderModelsRequest** | body | [**AiProfilesListProviderModelsRequest**](../../models/ai-profiles-list-provider-models-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/profiles/list-provider-models" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "providerType": "anthropic",
    "baseUrl": "https://api.openai.com/v1"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "providerType": "anthropic",
  "baseUrl": "https://api.openai.com/v1"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/profiles/list-provider-models", requestOptions)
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

var body = new AiProfilesListProviderModelsRequest(
    providerType: new AiProviderType(AiBuiltinProviderType.Anthropic),
    baseUrl: "https://api.openai.com/v1");

var result = await api.AiProfilesListProviderModelsAsync(aiProfilesListProviderModelsRequest: body);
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

	body := docspace_api_sdk.NewAiProfilesListProviderModelsRequest(
		docspace_api_sdk.AiProviderType{AiBuiltinProviderType: docspace_api_sdk.AIBUILTINPROVIDERTYPE_ANTHROPIC.Ptr()},
		"https://api.openai.com/v1",
	)

	result, _, err := client.AIProfilesAPI.
		AiProfilesListProviderModels(ctx).
		AiProfilesListProviderModelsRequest(*body).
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
    AiProfilesListProviderModelsRequest,
    AiProviderType,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ProfilesApi(api_client)

    body = AiProfilesListProviderModelsRequest(
        provider_type=AiProviderType(AiBuiltinProviderType.ANTHROPIC),
        base_url="https://api.openai.com/v1",
    )

    result = api.ai_profiles_list_provider_models(ai_profiles_list_provider_models_request=body)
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

import java.util.List;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        ProfilesApi api = new ProfilesApi(apiClient);

        AiProfilesListProviderModelsRequest body = new AiProfilesListProviderModelsRequest()
                .providerType(new AiProviderType())
                .baseUrl("https://api.openai.com/v1");

        List<AiModel> result = api.aiProfilesListProviderModels(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIProfilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiProfilesListProviderModelsRequest
import onlyoffice.docspace.api.sdk.models.AiProviderType

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIProfilesApi::class.java)

    val body = AiProfilesListProviderModelsRequest(
        providerType = AiProviderType(),
        baseUrl = "https://api.openai.com/v1"
    )

    val response = api.aiProfilesListProviderModels(aiProfilesListProviderModelsRequest = body)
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
use OpenAPI\Client\Model\AiProfilesListProviderModelsRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ProfilesApi(null, $config);

$body = (new AiProfilesListProviderModelsRequest())
    ->setProviderType(AiBuiltinProviderType::ANTHROPIC)
    ->setBaseUrl("https://api.openai.com/v1");

$result = $api->aiProfilesListProviderModels(ai_profiles_list_provider_models_request: $body);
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

body = DocspaceApiSdk::AiProfilesListProviderModelsRequest.new(
  provider_type: DocspaceApiSdk::AiBuiltinProviderType::ANTHROPIC,
  base_url: 'https://api.openai.com/v1'
)

result = api.ai_profiles_list_provider_models(body)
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

let body = AiProfilesListProviderModelsRequest(
    providerType: AiProviderType.typeAiBuiltinProviderType(AiBuiltinProviderType.anthropic),
    baseUrl: "https://api.openai.com/v1"
)

let result = try await AIProfilesApi.aiProfilesListProviderModels(
    aiProfilesListProviderModelsRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiBuiltinProviderType,
    AiProfilesListProviderModelsRequest,
    Configuration,
    ProfilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ProfilesApi(config);

    const body: AiProfilesListProviderModelsRequest = {
        providerType: AiBuiltinProviderType.Anthropic,
        baseUrl: "https://api.openai.com/v1",
    };

    const response = await api.aiProfilesListProviderModels({
        aiProfilesListProviderModelsRequest: body,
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
| **200** | The models the endpoint offers for the supplied credentials. | [**List**](../../models/ai-model.md) | - |
| **400** | `providerType` or `baseUrl` is missing, `providerType` names no provider the service has, `baseUrl` points at a private network address, `apiKey` holds characters that cannot travel in an HTTP header, or the provider rejected the supplied API key. A body that is not valid JSON is refused with 400 as well. | [**aiProfilesListProviderModels_400_response**](../../models/ai-profiles-list-provider-models-400-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**List**](../../models/ai-model.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
