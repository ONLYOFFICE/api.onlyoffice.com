# aiAssignmentsAssign

> AiAssignmentMutationResult aiAssignmentsAssign(AiAssignmentsAssignRequest)

`PUT /api/2.0/ai/assignments/assign`

Bind a profile to an action

Binds a profile to one AI action portal-wide, creating the assignment or replacing it in place, and returns the result. Both `actionType` and `profileId` are required. The profile's declared capabilities are checked against the action, so a model that cannot generate images cannot be bound to `ImageGeneration` - the `Default` slot is exempt, because it stands in for every action. There is no room-scoped form of this write; the reads accept an `entityId` for compatibility and answer the same portal-wide bindings.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiAssignmentsAssignRequest** | body | [**AiAssignmentsAssignRequest**](../../models/ai-assignments-assign-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/assignments/assign" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "actionType": "Default",
    "profileId": "YOUR_PROFILE_ID"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "actionType": "Default",
  "profileId": "YOUR_PROFILE_ID"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/assignments/assign", requestOptions)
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

var api = new AssignmentsApi(config);

var body = new AiAssignmentsAssignRequest(
    actionType: AiActionType.Default,
    profileId: "YOUR_PROFILE_ID");

var result = await api.AiAssignmentsAssignAsync(aiAssignmentsAssignRequest: body);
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

	body := docspace_api_sdk.NewAiAssignmentsAssignRequest(docspace_api_sdk.AIACTIONTYPE_DEFAULT, "YOUR_PROFILE_ID")

	result, _, err := client.AIAssignmentsAPI.
		AiAssignmentsAssign(ctx).
		AiAssignmentsAssignRequest(*body).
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
from docspace_api_sdk.models import AiActionType, AiAssignmentsAssignRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AssignmentsApi(api_client)

    body = AiAssignmentsAssignRequest(
        action_type=AiActionType.DEFAULT,
        profile_id="YOUR_PROFILE_ID",
    )

    result = api.ai_assignments_assign(ai_assignments_assign_request=body)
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

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        AssignmentsApi api = new AssignmentsApi(apiClient);

        AiAssignmentsAssignRequest body = new AiAssignmentsAssignRequest()
                .actionType(AiActionType.DEFAULT)
                .profileId("YOUR_PROFILE_ID");

        AiAssignmentMutationResult result = api.aiAssignmentsAssign(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAssignmentsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiActionType
import onlyoffice.docspace.api.sdk.models.AiAssignmentsAssignRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAssignmentsApi::class.java)

    val body = AiAssignmentsAssignRequest(
        actionType = AiActionType.Default,
        profileId = "YOUR_PROFILE_ID"
    )

    val response = api.aiAssignmentsAssign(aiAssignmentsAssignRequest = body)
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
use OpenAPI\Client\Model\AiActionType;
use OpenAPI\Client\Model\AiAssignmentsAssignRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AssignmentsApi(null, $config);

$body = (new AiAssignmentsAssignRequest())
    ->setActionType(AiActionType::_DEFAULT)
    ->setProfileId("YOUR_PROFILE_ID");

$result = $api->aiAssignmentsAssign(ai_assignments_assign_request: $body);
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

body = DocspaceApiSdk::AiAssignmentsAssignRequest.new(
  action_type: DocspaceApiSdk::AiActionType::DEFAULT,
  profile_id: 'YOUR_PROFILE_ID'
)

result = api.ai_assignments_assign(body)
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

let body = AiAssignmentsAssignRequest(
    actionType: AiActionType._default,
    profileId: "YOUR_PROFILE_ID"
)

let result = try await AIAssignmentsApi.aiAssignmentsAssign(
    aiAssignmentsAssignRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiActionType,
    AiAssignmentsAssignRequest,
    AssignmentsApi,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AssignmentsApi(config);

    const body: AiAssignmentsAssignRequest = {
        actionType: AiActionType.Default,
        profileId: "YOUR_PROFILE_ID",
    };

    const response = await api.aiAssignmentsAssign({ aiAssignmentsAssignRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Whether the binding was stored. A failure is reported in `error` rather than as a status. | [**AiAssignmentMutationResult**](../../models/ai-assignment-mutation-result.md) | - |
| **400** | `actionType` or `profileId` is missing. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiAssignmentMutationResult**](../../models/ai-assignment-mutation-result.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
