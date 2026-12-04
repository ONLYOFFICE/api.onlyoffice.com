# getThreadAttachments

> FileArrayWrapper getThreadAttachments(id, threadId, count, startIndex, sortBy, sortOrder, filterValue)

`GET /api/2.0/files/rooms/{id}/threads/{threadId}/attachments`

Get the AI thread attachments

Returns the attachments of a thread in an AI project, one page at a time. They are the files that the user sent with the messages of the thread. Requires read access to the project. Other callers get 403. Only the author of the thread sees these files. The call is read-only. The total in the answer counts the files of all pages. A thread with no attachments yet gives an empty list. Without a valid `sortBy`, the call uses the saved default order of the account. The call returns 404 for an unknown AI project or thread. A thread of another user also returns 404, even to the project owner or a DocSpace admin. The call returns 400 if `count` or `startIndex` is out of range. It also returns 403 if AI features are turned off on the portal. To get the files the chat tools created in the thread, use `GET api/2.0/files/rooms/{id}/threads/{threadId}/artifacts`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **Integer** (int32) | ID of the AI project the thread was started in. Take it from `GET api/2.0/files/rooms` with `searchArea` set to `AiHub`, which lists the AI projects together with the other AI rooms. | [required] [example: `18432`] |
| **threadId** | path | **UUID** (uuid) | ID of a thread the caller started in the project. Take it from `GET api/2.0/ai/threads/list` with `entityId` set to the project ID. | [required] [example: `0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90`] |
| **count** | query | **Integer** (int32) | The maximum number of files to return. | [optional] [example: `25`] [min: 1] [max: 100] |
| **startIndex** | query | **Integer** (int32) | The number of files to skip. | [optional] [example: `0`] [min: 0] [max: 2147483647] |
| **sortBy** | query | **String** | The name of the field the files are ordered by, matched case-insensitively against the file sort fields: `DateAndTime`, `AZ`, `Size`, `Author`, `Type`, `New`, `DateAndTimeCreation`, `RoomType`, `Tags`, `Room`, `CustomOrder`, `LastOpened` and `UsedSpace`. Without a recognized value the saved default order of the account applies. | [optional] [example: `DateAndTime`] |
| **sortOrder** | query | **SortOrder** | The sort order. | [optional] [example: `1`] [enum: `0`, `1`] |
| **filterValue** | query | **String** | The text to search for in the file titles. | [optional] [example: `report`] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl "https://yourportal.onlyoffice.com/api/2.0/files/rooms/18432/threads/0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90/attachments" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const requestOptions = {
  method: "GET",
  headers: myHeaders,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/rooms/18432/threads/0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90/attachments", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Rooms;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new AIApi(config);

var result = await api.GetThreadAttachmentsAsync(
    id: 18432,
    threadId: Guid.Parse("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"));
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

	result, _, err := client.RoomsAIAPI.GetThreadAttachments(ctx, 18432, "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90").Execute()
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

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AIApi(api_client)

    result = api.get_thread_attachments(
        id=18432,
        thread_id=UUID("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"),
    )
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

        FileArrayWrapper result = api.getThreadAttachments(
                18432, // id
                UUID.fromString("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90"), // threadId
                null, // count
                null, // startIndex
                null, // sortBy
                null, // sortOrder
                null // filterValue
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.AIApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIApi::class.java)

    val response = api.getThreadAttachments(
        id = 18432,
        threadId = UUID.fromString("0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90")
    )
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

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AIApi(null, $config);

$result = $api->getThreadAttachments(id: 18432, thread_id: "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90");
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

result = api.get_thread_attachments(18432, '0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90')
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

let result = try await RoomsAIApi.getThreadAttachments(
    id: 18432,
    threadId: UUID(uuidString: "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90")!,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, RoomsAIApi } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new RoomsAIApi(config);

    const response = await api.getThreadAttachments({
        id: 18432,
        threadId: "0198c3f4-6a2e-7c41-9b8d-2f5e7a1c3d90",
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
| **200** | The attachments of the thread | [**FileArrayWrapper**](../../models/file-array-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | `count` is outside its allowed range or `startIndex` is negative | - | - |
| **403** | The caller may not read the project, or the AI features are turned off on the portal | - | - |
| **404** | No AI project has this id, or it has no such thread of the caller | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileArrayWrapper**](../../models/file-array-wrapper.md)

## Authorization

[Basic](../rooms.md#basic), [OAuth2](../rooms.md#oauth2) (scopes: read, write), [ApiKeyBearer](../rooms.md#apikeybearer), [asc_auth_key](../rooms.md#asc_auth_key), [Bearer](../rooms.md#bearer), [OpenId](../rooms.md#openid)

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json
