# aiPreferencesSetToolPermissionMode

> AiSuccessResponse aiPreferencesSetToolPermissionMode(AiPreferencesSetToolPermissionModeRequest)

`PUT /api/2.0/ai/preferences/set-tool-permission-mode`

Set tool permission mode

Persists the tool permission mode of the calling user. `value` has to be one of `ask`, `auto`, `allow`: anything else is rejected rather than coerced, so an absent or mistyped value can never overwrite the stored mode. `entityId` is validated like on the other writes and otherwise ignored - the mode applies to every chat of the user. Idempotent.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiPreferencesSetToolPermissionModeRequest** | body | [**AiPreferencesSetToolPermissionModeRequest**](../../models/ai-preferences-set-tool-permission-mode-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/preferences/set-tool-permission-mode" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "value": "ask"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "value": "ask"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/preferences/set-tool-permission-mode", requestOptions)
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

var body = new AiPreferencesSetToolPermissionModeRequest(value: AiChatToolPermissionMode.Ask);

var result = await api.AiPreferencesSetToolPermissionModeAsync(aiPreferencesSetToolPermissionModeRequest: body);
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

	body := docspace_api_sdk.NewAiPreferencesSetToolPermissionModeRequest(docspace_api_sdk.AICHATTOOLPERMISSIONMODE_ASK)

	result, _, err := client.AIPreferencesAPI.
		AiPreferencesSetToolPermissionMode(ctx).
		AiPreferencesSetToolPermissionModeRequest(*body).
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
    AiChatToolPermissionMode,
    AiPreferencesSetToolPermissionModeRequest,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PreferencesApi(api_client)

    body = AiPreferencesSetToolPermissionModeRequest(value=AiChatToolPermissionMode.ASK)

    result = api.ai_preferences_set_tool_permission_mode(ai_preferences_set_tool_permission_mode_request=body)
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

        AiPreferencesSetToolPermissionModeRequest body = new AiPreferencesSetToolPermissionModeRequest()
                .value(AiChatToolPermissionMode.ASK);

        AiSuccessResponse result = api.aiPreferencesSetToolPermissionMode(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIPreferencesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiChatToolPermissionMode
import onlyoffice.docspace.api.sdk.models.AiPreferencesSetToolPermissionModeRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIPreferencesApi::class.java)

    val body = AiPreferencesSetToolPermissionModeRequest(
        `value` = AiChatToolPermissionMode.ask
    )

    val response = api.aiPreferencesSetToolPermissionMode(aiPreferencesSetToolPermissionModeRequest = body)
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
use OpenAPI\Client\Model\AiChatToolPermissionMode;
use OpenAPI\Client\Model\AiPreferencesSetToolPermissionModeRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PreferencesApi(null, $config);

$body = (new AiPreferencesSetToolPermissionModeRequest())
    ->setValue(AiChatToolPermissionMode::ASK);

$result = $api->aiPreferencesSetToolPermissionMode(ai_preferences_set_tool_permission_mode_request: $body);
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

body = DocspaceApiSdk::AiPreferencesSetToolPermissionModeRequest.new(value: DocspaceApiSdk::AiChatToolPermissionMode::ASK)

result = api.ai_preferences_set_tool_permission_mode(body)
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

let body = AiPreferencesSetToolPermissionModeRequest(
    value: AiChatToolPermissionMode.ask
)

let result = try await AIPreferencesApi.aiPreferencesSetToolPermissionMode(
    aiPreferencesSetToolPermissionModeRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiChatToolPermissionMode,
    AiPreferencesSetToolPermissionModeRequest,
    Configuration,
    PreferencesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PreferencesApi(config);

    const body: AiPreferencesSetToolPermissionModeRequest = {
        value: AiChatToolPermissionMode.Ask,
    };

    const response = await api.aiPreferencesSetToolPermissionMode({
        aiPreferencesSetToolPermissionModeRequest: body,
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
| **200** | Confirms the preference was stored. | [**AiSuccessResponse**](../../models/ai-success-response.md) | - |
| **400** | `value` is not one of `ask`, `auto`, `allow`, or `entityId` is not a room ID. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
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
