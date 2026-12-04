# aiPreferencesSetReasoningLevel

> AiSuccessResponse aiPreferencesSetReasoningLevel(AiPreferencesSetReasoningLevelRequest)

`PUT /api/2.0/ai/preferences/set-reasoning-level`

Set reasoning level

Persists the extended-thinking depth of the scope as its single stored value: a depth turns deep mode on at that depth, `off` turns it off and replaces the stored depth (a later deep-mode `true` without a depth lands on `medium`). `entityId` picks a room and omitting it writes the portal-wide preference. Idempotent.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiPreferencesSetReasoningLevelRequest** | body | [**AiPreferencesSetReasoningLevelRequest**](../../models/ai-preferences-set-reasoning-level-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/preferences/set-reasoning-level" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "value": "off"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "value": "off"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/preferences/set-reasoning-level", requestOptions)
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

var api = new PreferencesApi(config);

var body = new AiPreferencesSetReasoningLevelRequest(value: AiReasoningLevel.Off);

var result = await api.AiPreferencesSetReasoningLevelAsync(aiPreferencesSetReasoningLevelRequest: body);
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

	body := docspace_api_sdk.NewAiPreferencesSetReasoningLevelRequest(docspace_api_sdk.AIREASONINGLEVEL_OFF)

	result, _, err := client.AIPreferencesAPI.
		AiPreferencesSetReasoningLevel(ctx).
		AiPreferencesSetReasoningLevelRequest(*body).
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
from docspace_api_sdk.api.ai.preferences_api import PreferencesApi
from docspace_api_sdk.models import (
    AiPreferencesSetReasoningLevelRequest,
    AiReasoningLevel,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PreferencesApi(api_client)

    body = AiPreferencesSetReasoningLevelRequest(value=AiReasoningLevel.OFF)

    result = api.ai_preferences_set_reasoning_level(ai_preferences_set_reasoning_level_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.PreferencesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        PreferencesApi api = new PreferencesApi(apiClient);

        AiPreferencesSetReasoningLevelRequest body = new AiPreferencesSetReasoningLevelRequest()
                .value(AiReasoningLevel.OFF);

        AiSuccessResponse result = api.aiPreferencesSetReasoningLevel(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIPreferencesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiPreferencesSetReasoningLevelRequest
import onlyoffice.docspace.api.sdk.models.AiReasoningLevel

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIPreferencesApi::class.java)

    val body = AiPreferencesSetReasoningLevelRequest(
        `value` = AiReasoningLevel.off
    )

    val response = api.aiPreferencesSetReasoningLevel(aiPreferencesSetReasoningLevelRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\PreferencesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiPreferencesSetReasoningLevelRequest;
use OpenAPI\Client\Model\AiReasoningLevel;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PreferencesApi(null, $config);

$body = (new AiPreferencesSetReasoningLevelRequest())
    ->setValue(AiReasoningLevel::OFF);

$result = $api->aiPreferencesSetReasoningLevel(ai_preferences_set_reasoning_level_request: $body);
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

api = DocspaceApiSdk::AI::PreferencesApi.new

body = DocspaceApiSdk::AiPreferencesSetReasoningLevelRequest.new(value: DocspaceApiSdk::AiReasoningLevel::OFF)

result = api.ai_preferences_set_reasoning_level(body)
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

let body = AiPreferencesSetReasoningLevelRequest(
    value: AiReasoningLevel.off
)

let result = try await AIPreferencesApi.aiPreferencesSetReasoningLevel(
    aiPreferencesSetReasoningLevelRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiPreferencesSetReasoningLevelRequest,
    AiReasoningLevel,
    Configuration,
    PreferencesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PreferencesApi(config);

    const body: AiPreferencesSetReasoningLevelRequest = { value: AiReasoningLevel.Off };

    const response = await api.aiPreferencesSetReasoningLevel({
        aiPreferencesSetReasoningLevelRequest: body,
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
| **200** | Success. | [**AiSuccessResponse**](../../models/ai-success-response.md) | - |
| **400** | `value` is not one of the depths, or `entityId` is not a room ID. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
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
