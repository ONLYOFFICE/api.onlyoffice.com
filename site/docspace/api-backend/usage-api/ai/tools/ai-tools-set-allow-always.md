# aiToolsSetAllowAlways

> AiSuccessResponse aiToolsSetAllowAlways(AiToolsSetAllowAlwaysRequest)

`PUT /api/2.0/ai/tools/set-allow-always`

Set allow always

Adds one tool to the scope's always-allow list, or takes it off, which decides whether a call to it pauses the round for approval. `serverType` and `toolName` have to be non-empty strings and `value` a real boolean - `true` adds, `false` removes - and anything else is rejected before the list is touched, so a malformed body can no longer grant a permanent approval. Unlike the disable operation, `serverType` is not checked against the known server types: an unknown one is stored and then simply never matches. `entityId` has to name a room the caller can open.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiToolsSetAllowAlwaysRequest** | body | [**AiToolsSetAllowAlwaysRequest**](../../models/ai-tools-set-allow-always-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/tools/set-allow-always" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "serverType": "YOUR_SERVER_TYPE",
    "toolName": "YOUR_TOOL_NAME",
    "value": false
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "serverType": "YOUR_SERVER_TYPE",
  "toolName": "YOUR_TOOL_NAME",
  "value": false
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/tools/set-allow-always", requestOptions)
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

var api = new ToolsApi(config);

var body = new AiToolsSetAllowAlwaysRequest(
    serverType: "YOUR_SERVER_TYPE",
    toolName: "YOUR_TOOL_NAME",
    value: false);

var result = await api.AiToolsSetAllowAlwaysAsync(aiToolsSetAllowAlwaysRequest: body);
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

	body := docspace_api_sdk.NewAiToolsSetAllowAlwaysRequest("YOUR_SERVER_TYPE", "YOUR_TOOL_NAME", false)

	result, _, err := client.AIToolsAPI.
		AiToolsSetAllowAlways(ctx).
		AiToolsSetAllowAlwaysRequest(*body).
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
from docspace_api_sdk.api.ai.tools_api import ToolsApi
from docspace_api_sdk.models import AiToolsSetAllowAlwaysRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ToolsApi(api_client)

    body = AiToolsSetAllowAlwaysRequest(
        server_type="YOUR_SERVER_TYPE",
        tool_name="YOUR_TOOL_NAME",
        value=False,
    )

    result = api.ai_tools_set_allow_always(ai_tools_set_allow_always_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.ToolsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        ToolsApi api = new ToolsApi(apiClient);

        AiToolsSetAllowAlwaysRequest body = new AiToolsSetAllowAlwaysRequest()
                .serverType("YOUR_SERVER_TYPE")
                .toolName("YOUR_TOOL_NAME")
                .value(false);

        AiSuccessResponse result = api.aiToolsSetAllowAlways(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIToolsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiToolsSetAllowAlwaysRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIToolsApi::class.java)

    val body = AiToolsSetAllowAlwaysRequest(
        serverType = "YOUR_SERVER_TYPE",
        toolName = "YOUR_TOOL_NAME",
        `value` = false
    )

    val response = api.aiToolsSetAllowAlways(aiToolsSetAllowAlwaysRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\ToolsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiToolsSetAllowAlwaysRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ToolsApi(null, $config);

$body = (new AiToolsSetAllowAlwaysRequest())
    ->setServerType("YOUR_SERVER_TYPE")
    ->setToolName("YOUR_TOOL_NAME")
    ->setValue(false);

$result = $api->aiToolsSetAllowAlways(ai_tools_set_allow_always_request: $body);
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

api = DocspaceApiSdk::AI::ToolsApi.new

body = DocspaceApiSdk::AiToolsSetAllowAlwaysRequest.new(
  server_type: 'YOUR_SERVER_TYPE',
  tool_name: 'YOUR_TOOL_NAME',
  value: false
)

result = api.ai_tools_set_allow_always(body)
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

let body = AiToolsSetAllowAlwaysRequest(
    serverType: "YOUR_SERVER_TYPE",
    toolName: "YOUR_TOOL_NAME",
    value: false
)

let result = try await AIToolsApi.aiToolsSetAllowAlways(
    aiToolsSetAllowAlwaysRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiToolsSetAllowAlwaysRequest,
    Configuration,
    ToolsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ToolsApi(config);

    const body: AiToolsSetAllowAlwaysRequest = {
        serverType: "YOUR_SERVER_TYPE",
        toolName: "YOUR_TOOL_NAME",
        value: false,
    };

    const response = await api.aiToolsSetAllowAlways({
        aiToolsSetAllowAlwaysRequest: body,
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
| **200** | Confirms the always-allow list was updated. | [**AiSuccessResponse**](../../models/ai-success-response.md) | - |
| **400** | `serverType` or `toolName` is missing or empty, or `value` is not a boolean. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The referenced object does not exist: an unknown or deleted room named by `entityId`, or an object the caller cannot read - for those the two cases are deliberately indistinguishable. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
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
