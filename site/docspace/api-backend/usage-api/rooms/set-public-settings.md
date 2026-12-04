# setPublicSettings

> setPublicSettings(SetPublicDto)

`PUT /api/2.0/files/roomtemplate/public`

Set room template public access

Changes whether a room template is shared with everyone. If `public` is true, the Everyone group gets read access. Then any user who can create rooms can use the template with `POST api/2.0/files/rooms/fromtemplate`. If `public` is false, the Everyone group loses access. In both cases, the call removes access for all other users and groups of the template. This includes the users from `share` at creation. So you cannot add one recipient with this call. Only the owner of the template can call it. Other callers get 403, even the portal owner. The call changes data and returns nothing. You can repeat it with the same body. The call returns 404 if `id` is an ordinary room or unknown. It returns 400 if the body has no `id` or `id` is less than 1. To read the setting, use `GET api/2.0/files/roomtemplate/{id}/public`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **SetPublicDto** | body | [**SetPublicDto**](../models/set-public-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/roomtemplate/public" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1234
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "id": 1234
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/roomtemplate/public", requestOptions)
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

var body = new SetPublicDto(id: 1234);

await api.SetPublicSettingsAsync(setPublicDto: body);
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

	body := docspace_api_sdk.NewSetPublicDto(1234)

	_, err := client.RoomsAPI.
		SetPublicSettings(ctx).
		SetPublicDto(*body).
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
from docspace_api_sdk.models import SetPublicDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = RoomsApi(api_client)

    body = SetPublicDto(id=1234)

    api.set_public_settings(set_public_dto=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Rooms.RoomsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        RoomsApi api = new RoomsApi(apiClient);

        SetPublicDto body = new SetPublicDto().id(1234);

        api.setPublicSettings(body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.RoomsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SetPublicDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(RoomsApi::class.java)

    val body = SetPublicDto(id = 1234)

    val response = api.setPublicSettings(setPublicDto = body)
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
use OpenAPI\Client\Model\SetPublicDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new RoomsApi(null, $config);

$body = (new SetPublicDto())->setId(1234);

$api->setPublicSettings(set_public_dto: $body);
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

body = DocspaceApiSdk::SetPublicDto.new(id: 1234)

api.set_public_settings(set_public_dto: body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = SetPublicDto(id: 1234)

try await RoomsApi.setPublicSettings(setPublicDto: body, apiConfiguration: config)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    RoomsApi,
    SetPublicDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new RoomsApi(config);

    const body: SetPublicDto = { id: 1234 };

    await api.setPublicSettings({ setPublicDto: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The recipient list of the template has been rewritten to match the requested access; nothing is returned | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `id`, or `id` is less than 1 | - | - |
| **403** | The caller is not allowed to change who the template is shared with | - | - |
| **404** | `id` does not identify a room template | - | - |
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
