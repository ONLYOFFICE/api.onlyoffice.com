# linkProjectSources

> linkProjectSources(id, LinkAiProjectSourcesRequest)

`POST /api/2.0/files/rooms/{id}/sources`

Link sources to an AI project

Links Instructions and Knowledge rooms to an AI project as its sources. Every project member then gets read access to these rooms. A member with a higher role in a room keeps that role. Requires the right to manage the project. Other callers get 403, including members with read access only. Each listed room must be an Instructions or Knowledge room the caller can read. Read access that comes only from a membership of another project does not count. If any room fails this check, the call returns 400 and links nothing. The call changes data and skips rooms that are already linked. So you can repeat it with the same body. It returns 400 if `roomIds` is empty or too long. It also returns 400 if the project would hold more than 20 rooms of one kind. If the ID is not an AI project, the call returns 404. AI features turned off on the portal also return 403. To see the linked rooms, use `GET api/2.0/files/rooms/{id}/sources`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **Integer** (int32) | ID of the project. | [required] [example: `1`] |
| **LinkAiProjectSourcesRequest** | body | [**LinkAiProjectSourcesRequest**](../../models/link-ai-project-sources-request.md) | The rooms to link. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/rooms/1/sources" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "roomIds": [
      17001,
      17020
    ]
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "roomIds": [
    17001,
    17020
  ]
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/rooms/1/sources", requestOptions)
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

var body = new LinkAiProjectSourcesRequest(roomIds: new List<int> { 17001, 17020 });

await api.LinkProjectSourcesAsync(id: 1, linkAiProjectSourcesRequest: body);
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
	"context"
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

	body := docspace_api_sdk.NewLinkAiProjectSourcesRequest([]int32{17001, 17020})

	_, err := client.RoomsAIAPI.
		LinkProjectSources(ctx, 1).
		LinkAiProjectSourcesRequest(*body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.rooms.ai_api import AIApi
from docspace_api_sdk.models import LinkAiProjectSourcesRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AIApi(api_client)

    body = LinkAiProjectSourcesRequest(room_ids=[17001, 17020])

    api.link_project_sources(id=1, link_ai_project_sources_request=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Rooms.AIApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;
import java.util.LinkedHashSet;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        AIApi api = new AIApi(apiClient);

        LinkAiProjectSourcesRequest body = new LinkAiProjectSourcesRequest()
                .roomIds(new LinkedHashSet<>(Arrays.asList(17001, 17020)));

        api.linkProjectSources(1, body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.AIApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.LinkAiProjectSourcesRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIApi::class.java)

    val body = LinkAiProjectSourcesRequest(roomIds = setOf(17001, 17020))

    val response = api.linkProjectSources(id = 1, linkAiProjectSourcesRequest = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Rooms\AIApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\LinkAiProjectSourcesRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AIApi(null, $config);

$body = (new LinkAiProjectSourcesRequest())
    ->setRoomIds([17001, 17020]);

$api->linkProjectSources(id: 1, link_ai_project_sources_request: $body);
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

body = DocspaceApiSdk::LinkAiProjectSourcesRequest.new(room_ids: [17001, 17020])

api.link_project_sources(1, body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = LinkAiProjectSourcesRequest(roomIds: [17001, 17020])

try await RoomsAIApi.linkProjectSources(
    id: 1,
    linkAiProjectSourcesRequest: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    LinkAiProjectSourcesRequest,
    RoomsAIApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new RoomsAIApi(config);

    const body: LinkAiProjectSourcesRequest = { roomIds: new Set([17001, 17020]) };

    await api.linkProjectSources({ id: 1, linkAiProjectSourcesRequest: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **204** | The rooms are linked | - | - |
| **400** | `roomIds` is empty or longer than 40 items, a room is not an active Instructions or Knowledge room the caller can read other than through another project, or the project would hold more than 20 rooms of one kind | - | - |
| **403** | The caller may not edit the project, or the AI features are turned off on the portal | - | - |
| **404** | No AI project has this id | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](../rooms.md#basic), [OAuth2](../rooms.md#oauth2) (scopes: read, write), [ApiKeyBearer](../rooms.md#apikeybearer), [asc_auth_key](../rooms.md#asc_auth_key), [Bearer](../rooms.md#bearer), [OpenId](../rooms.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
