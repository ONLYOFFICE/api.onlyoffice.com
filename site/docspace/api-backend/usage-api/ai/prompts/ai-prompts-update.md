# aiPromptsUpdate

> AiPromptMutationResult aiPromptsUpdate(AiPromptsUpdateRequest)

`PUT /api/2.0/ai/prompts/update`

Update a saved prompt

Changes a saved prompt and returns the stored result. Only the fields present in `updates` are written, so a partial object leaves the rest of the prompt alone. The name and the folder reference are re-validated whenever either changes, which means an update can fail on a name another prompt in the same folder already uses - that answers 409, an unknown prompt or folder 404, an empty or non-string value 400, always with the `{ success: false, error }` body. Use `PUT api/2.0/ai/prompts/move` to change only the folder.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiPromptsUpdateRequest** | body | [**AiPromptsUpdateRequest**](../../models/ai-prompts-update-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/prompts/update" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "YOUR_ID",
    "updates": {}
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "id": "YOUR_ID",
  "updates": {}
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/prompts/update", requestOptions)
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

var api = new PromptsApi(config);

var body = new AiPromptsUpdateRequest(id: "YOUR_ID", updates: new AiPromptsUpdateRequestUpdates());

var result = await api.AiPromptsUpdateAsync(aiPromptsUpdateRequest: body);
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

	body := docspace_api_sdk.NewAiPromptsUpdateRequest(
		"YOUR_ID",
		*docspace_api_sdk.NewAiPromptsUpdateRequestUpdates(),
	)

	result, _, err := client.AIPromptsAPI.
		AiPromptsUpdate(ctx).
		AiPromptsUpdateRequest(*body).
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
from docspace_api_sdk.api.ai.prompts_api import PromptsApi
from docspace_api_sdk.models import (
    AiPromptsUpdateRequest,
    AiPromptsUpdateRequestUpdates,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PromptsApi(api_client)

    body = AiPromptsUpdateRequest(id="YOUR_ID", updates=AiPromptsUpdateRequestUpdates())

    result = api.ai_prompts_update(ai_prompts_update_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.PromptsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        PromptsApi api = new PromptsApi(apiClient);

        AiPromptsUpdateRequest body = new AiPromptsUpdateRequest()
                .id("YOUR_ID")
                .updates(new AiPromptsUpdateRequestUpdates());

        AiPromptMutationResult result = api.aiPromptsUpdate(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIPromptsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiPromptsUpdateRequest
import onlyoffice.docspace.api.sdk.models.AiPromptsUpdateRequestUpdates

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIPromptsApi::class.java)

    val body = AiPromptsUpdateRequest(
        id = "YOUR_ID",
        updates = AiPromptsUpdateRequestUpdates()
    )

    val response = api.aiPromptsUpdate(aiPromptsUpdateRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\PromptsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiPromptsUpdateRequest;
use OpenAPI\Client\Model\AiPromptsUpdateRequestUpdates;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PromptsApi(null, $config);

$body = (new AiPromptsUpdateRequest())
    ->setId("YOUR_ID")
    ->setUpdates(new AiPromptsUpdateRequestUpdates());

$result = $api->aiPromptsUpdate(ai_prompts_update_request: $body);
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

api = DocspaceApiSdk::AI::PromptsApi.new

body = DocspaceApiSdk::AiPromptsUpdateRequest.new(
  id: 'YOUR_ID',
  updates: DocspaceApiSdk::AiPromptsUpdateRequestUpdates.new
)

result = api.ai_prompts_update(body)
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

let body = AiPromptsUpdateRequest(
    id: "YOUR_ID",
    updates: AiPromptsUpdateRequestUpdates()
)

let result = try await AIPromptsApi.aiPromptsUpdate(
    aiPromptsUpdateRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiPromptsUpdateRequest,
    Configuration,
    PromptsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PromptsApi(config);

    const body: AiPromptsUpdateRequest = { id: "YOUR_ID", updates: {} };

    const response = await api.aiPromptsUpdate({ aiPromptsUpdateRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Whether the prompt was updated, with the stored prompt in `prompt`. | [**AiPromptMutationResult**](../../models/ai-prompt-mutation-result.md) | - |
| **400** | `id` is missing, `updates` is not an object, or a field in it has the wrong type or is empty. A body that is not valid JSON is refused with 400 as well. | [**aiPromptsCreate_400_response**](../../models/ai-prompts-create-400-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | No prompt has this ID, or `folderId` names no folder of the caller's. | [**AiPromptMutationResult**](../../models/ai-prompt-mutation-result.md) | - |
| **409** | A prompt of that name already sits in the target folder. | [**AiPromptMutationResult**](../../models/ai-prompt-mutation-result.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiPromptMutationResult**](../../models/ai-prompt-mutation-result.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
