# aiAssignmentsBulkAssign

> AiBulkAssignmentResult aiAssignmentsBulkAssign(AiAssignmentsBulkAssignRequest)

`PUT /api/2.0/ai/assignments/bulk-assign`

Bulk assign

Applies many action-to-profile bindings in one write, which is how a settings screen saves the whole set. The body is a plain map of action type to profile ID, and every entry is validated before anything is written: one unknown action or one non-string profile ID rejects the request whole, so the set is never left half-applied. Each entry behaves as the single assign operation does, capability checks included. The answer carries the resulting assignment set.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiAssignmentsBulkAssignRequest** | body | **Map** | A map of action type to profile ID. Every key has to be a known action type and every value a profile ID; one bad entry rejects the whole map. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/assignments/bulk-assign" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "Chat": "00000000-0000-0000-0000-000000000000",
    "Default": "00000000-0000-0000-0000-000000000000"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "Chat": "00000000-0000-0000-0000-000000000000",
  "Default": "00000000-0000-0000-0000-000000000000"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/assignments/bulk-assign", requestOptions)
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

var api = new AssignmentsApi(config);

var body = new Dictionary<string, string> { ["Chat"] = "00000000-0000-0000-0000-000000000000", ["Default"] = "00000000-0000-0000-0000-000000000000" };

var result = await api.AiAssignmentsBulkAssignAsync(aiAssignmentsBulkAssignRequest: body);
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

	body := map[string]string{"Chat": "00000000-0000-0000-0000-000000000000", "Default": "00000000-0000-0000-0000-000000000000"}

	result, _, err := client.AIAssignmentsAPI.
		AiAssignmentsBulkAssign(ctx).
		AiAssignmentsBulkAssignRequest(body).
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
from docspace_api_sdk.api.ai.assignments_api import AssignmentsApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AssignmentsApi(api_client)

    body = {"Chat": "00000000-0000-0000-0000-000000000000", "Default": "00000000-0000-0000-0000-000000000000"}

    result = api.ai_assignments_bulk_assign(ai_assignments_bulk_assign_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.AssignmentsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.HashMap;
import java.util.Map;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        AssignmentsApi api = new AssignmentsApi(apiClient);

        Map<String, String> body = new HashMap<>();
        body.put("Chat", "00000000-0000-0000-0000-000000000000");
        body.put("Default", "00000000-0000-0000-0000-000000000000");

        AiBulkAssignmentResult result = api.aiAssignmentsBulkAssign(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAssignmentsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAssignmentsApi::class.java)

    val body = mapOf("Chat" to "00000000-0000-0000-0000-000000000000", "Default" to "00000000-0000-0000-0000-000000000000")

    val response = api.aiAssignmentsBulkAssign(aiAssignmentsBulkAssignRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\AssignmentsApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AssignmentsApi(null, $config);

$body = ["Chat" => "00000000-0000-0000-0000-000000000000", "Default" => "00000000-0000-0000-0000-000000000000"];

$result = $api->aiAssignmentsBulkAssign(ai_assignments_bulk_assign_request: $body);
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

api = DocspaceApiSdk::AI::AssignmentsApi.new

body = { 'Chat' => '00000000-0000-0000-0000-000000000000', 'Default' => '00000000-0000-0000-0000-000000000000' }

result = api.ai_assignments_bulk_assign(body)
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

let body: [String: String] = ["Chat": "00000000-0000-0000-0000-000000000000", "Default": "00000000-0000-0000-0000-000000000000"]

let result = try await AIAssignmentsApi.aiAssignmentsBulkAssign(
    aiAssignmentsBulkAssignRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AssignmentsApi, Configuration } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AssignmentsApi(config);

    const body: { [key: string]: string; } = {
        "Chat": "00000000-0000-0000-0000-000000000000",
        "Default": "00000000-0000-0000-0000-000000000000",
    };

    const response = await api.aiAssignmentsBulkAssign({
        aiAssignmentsBulkAssignRequest: body,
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
| **200** | Whether the set was stored, with `errors` listing the entries that were refused. | [**AiBulkAssignmentResult**](../../models/ai-bulk-assignment-result.md) | - |
| **400** | The body is not a map of action type to profile ID, or one of its keys is not a known action type. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiBulkAssignmentResult**](../../models/ai-bulk-assignment-result.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
