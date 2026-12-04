# setProjectModel

> AiProjectModelWrapper setProjectModel(id, UpdateAiProjectModelRequest)

`PUT /api/2.0/files/rooms/{id}/model`

Set the AI project model

Selects the AI model that answers in the chat of an AI project. The new choice replaces the previous one for every project member. Requires the right to manage the project. Other callers get 403, including members with read access only. The call changes data, and you can repeat it with the same body. No call clears the selection and returns the project to the portal-wide model. The call returns 400 for an invalid body or an unknown `profileId`. It also returns 400 if the profile serves only other tasks, such as image generation. If the ID is not an AI project, the call returns 404. AI features turned off on the portal also return 403.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **Integer** (int32) | ID of the project. | [required] [example: `1`] |
| **UpdateAiProjectModelRequest** | body | [**UpdateAiProjectModelRequest**](../../models/update-ai-project-model-request.md) | The model to set. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/rooms/1/model" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "profileId": "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "profileId": "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/rooms/1/model", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Rooms;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new AIApi(config);

var body = new UpdateAiProjectModelRequest(
    profileId: Guid.Parse("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"));

var result = await api.SetProjectModelAsync(id: 1, updateAiProjectModelRequest: body);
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

	body := docspace_api_sdk.NewUpdateAiProjectModelRequest("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90")

	result, _, err := client.RoomsAIAPI.
		SetProjectModel(ctx, 1).
		UpdateAiProjectModelRequest(*body).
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
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.rooms.ai_api import AIApi
from docspace_api_sdk.models import UpdateAiProjectModelRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AIApi(api_client)

    body = UpdateAiProjectModelRequest(profile_id=UUID("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"))

    result = api.set_project_model(id=1, update_ai_project_model_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Rooms.AIApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        AIApi api = new AIApi(apiClient);

        UpdateAiProjectModelRequest body = new UpdateAiProjectModelRequest()
                .profileId(UUID.fromString("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"));

        AiProjectModelWrapper result = api.setProjectModel(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.AIApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.UpdateAiProjectModelRequest

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIApi::class.java)

    val body = UpdateAiProjectModelRequest(
        profileId = UUID.fromString("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90")
    )

    val response = api.setProjectModel(id = 1, updateAiProjectModelRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Rooms\AIApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\UpdateAiProjectModelRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AIApi(null, $config);

$body = (new UpdateAiProjectModelRequest())
    ->setProfileId("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90");

$result = $api->setProjectModel(id: 1, update_ai_project_model_request: $body);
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

api = DocspaceApiSdk::Rooms::AIApi.new

body = DocspaceApiSdk::UpdateAiProjectModelRequest.new(profile_id: '0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90')

result = api.set_project_model(1, body)
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import Foundation
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = UpdateAiProjectModelRequest(
    profileId: UUID(uuidString: "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90")!
)

let result = try await RoomsAIApi.setProjectModel(
    id: 1,
    updateAiProjectModelRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    RoomsAIApi,
    UpdateAiProjectModelRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new RoomsAIApi(config);

    const body: UpdateAiProjectModelRequest = {
        profileId: "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90",
    };

    const response = await api.setProjectModel({
        id: 1,
        updateAiProjectModelRequest: body,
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
| **200** | The AI model profile now selected for the project | [**AiProjectModelWrapper**](../../models/ai-project-model-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `profileId`, the portal has no AI model profile with this id, or the profile cannot be used for chat | - | - |
| **403** | The caller may not edit the project, or the AI features are turned off on the portal | - | - |
| **404** | No AI project has this id | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**AiProjectModelWrapper**](../../models/ai-project-model-wrapper.md)

## Authorization

[Basic](../rooms.md#basic), [OAuth2](../rooms.md#oauth2) (scopes: read, write), [ApiKeyBearer](../rooms.md#apikeybearer), [asc_auth_key](../rooms.md#asc_auth_key), [Bearer](../rooms.md#bearer), [OpenId](../rooms.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
