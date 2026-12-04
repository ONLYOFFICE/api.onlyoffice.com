# deleteCustomTags

> deleteCustomTags(BatchTagsRequestDto)

`DELETE /api/2.0/files/tags`

Delete the custom room tags

Deletes custom room tags from the portal catalog and removes them from every room. The rooms and their content stay. Requires a DocSpace admin. Other callers get 403. A room admin can create tags but also gets 403 here. The call cannot be undone. Creating the name again with `POST api/2.0/files/tags` restores the tag but not its rooms. The call matches names, ignoring case on MySQL, and skips names that are not in the catalog. An empty list changes nothing. So a success does not prove that a tag was deleted, and you can repeat the call. To check a tag first, use `GET api/2.0/files/tags/{tagName}/haslinks`. The response has no body. To remove a tag from one room only, use `DELETE api/2.0/files/rooms/{id}/tags`. The call returns 400 if `names` is missing, or a name is empty, has only spaces, or is too long.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **BatchTagsRequestDto** | body | [**BatchTagsRequestDto**](../models/batch-tags-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X DELETE "https://yourportal.onlyoffice.com/api/2.0/files/tags" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "names": [
      "Finance",
      "2026"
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
  "names": [
    "Finance",
    "2026"
  ]
});

const requestOptions = {
  method: "DELETE",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/tags", requestOptions)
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

var api = new RoomsApi(config);

var body = new BatchTagsRequestDto(names: new List<string> { "Finance", "2026" });

await api.DeleteCustomTagsAsync(batchTagsRequestDto: body);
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

	body := docspace_api_sdk.NewBatchTagsRequestDto([]string{"Finance", "2026"})

	_, err := client.RoomsAPI.
		DeleteCustomTags(ctx).
		BatchTagsRequestDto(*body).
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
from docspace_api_sdk.api.rooms.rooms_api import RoomsApi
from docspace_api_sdk.models import BatchTagsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = RoomsApi(api_client)

    body = BatchTagsRequestDto(names=["Finance", "2026"])

    api.delete_custom_tags(batch_tags_request_dto=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Rooms.RoomsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        RoomsApi api = new RoomsApi(apiClient);

        BatchTagsRequestDto body = new BatchTagsRequestDto()
                .names(Arrays.asList("Finance", "2026"));

        api.deleteCustomTags(body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.RoomsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.BatchTagsRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(RoomsApi::class.java)

    val body = BatchTagsRequestDto(names = listOf("Finance", "2026"))

    val response = api.deleteCustomTags(batchTagsRequestDto = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Rooms\RoomsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\BatchTagsRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new RoomsApi(null, $config);

$body = (new BatchTagsRequestDto())->setNames(["Finance", "2026"]);

$api->deleteCustomTags(batch_tags_request_dto: $body);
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

api = DocspaceApiSdk::Rooms::RoomsApi.new

body = DocspaceApiSdk::BatchTagsRequestDto.new(names: ['Finance', '2026'])

api.delete_custom_tags(batch_tags_request_dto: body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = BatchTagsRequestDto(names: ["Finance", "2026"])

try await RoomsApi.deleteCustomTags(batchTagsRequestDto: body, apiConfiguration: config)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    BatchTagsRequestDto,
    Configuration,
    RoomsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new RoomsApi(config);

    const body: BatchTagsRequestDto = { names: ["Finance", "2026"] };

    await api.deleteCustomTags({ batchTagsRequestDto: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The tags were removed from the catalog and from every room | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `names`, or a name is empty, blank or longer than 255 characters | - | - |
| **403** | Only a portal administrator can delete tags | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](rooms.md#basic), [OAuth2](rooms.md#oauth2) (scopes: read, write), [ApiKeyBearer](rooms.md#apikeybearer), [asc_auth_key](rooms.md#asc_auth_key), [Bearer](rooms.md#bearer), [OpenId](rooms.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
