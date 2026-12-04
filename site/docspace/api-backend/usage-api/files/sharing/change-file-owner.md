# changeFileOwner

> FileEntryBaseArrayWrapper changeFileOwner(ChangeOwnerRequestDto)

`POST /api/2.0/files/owner`

Change the room or file owner

Changes the owner of the listed rooms and files to one account. Requires the owner of each listed entry, or a DocSpace admin. Other callers get 403. In a private room, a DocSpace admin must also be a member. Any role works. The call changes data, one entry at a time. It stops at the first entry it may not change, and earlier entries stay changed. An entry that the account already owns stays unchanged, so you can repeat the call. The previous owner stays in a transferred room as its room manager. A transferred file gets a new version by the new owner. The call skips third-party files. The call returns 403 if the new owner is not an active DocSpace admin or room admin. It also returns 403 for a private room if the new owner has no encryption keys. It also returns 403 for a folder that is not a room, or a file outside the common section. A file that is locked or being edited also returns 403. If the new owner lacks keys to some encrypted files of a private room, the call returns 409. To find these files, use `GET api/2.0/privacyroom/{roomId}/access/missing`. After their keys are added, repeat the call. Without `userId`, the call returns 400. It also returns 400 if a string file id points to a storage account that is not connected.  Raises the `room.updated` webhook for every listed room whose owner changes. Raises the `agent.updated` webhook instead for a listed AI agent whose owner changes. Raises the `file.updated` webhook for every file whose owner changes.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **ChangeOwnerRequestDto** | body | [**ChangeOwnerRequestDto**](../../models/change-owner-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/owner" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "9924256a-739c-462b-af15-e652a3b1b6eb"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "userId": "9924256a-739c-462b-af15-e652a3b1b6eb"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/owner", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Files;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new SharingApi(config);

var body = new ChangeOwnerRequestDto(userId: Guid.Parse("9924256a-739c-462b-af15-e652a3b1b6eb"));

var result = await api.ChangeFileOwnerAsync(changeOwnerRequestDto: body);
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

	body := docspace_api_sdk.NewChangeOwnerRequestDto("9924256a-739c-462b-af15-e652a3b1b6eb")

	result, _, err := client.FilesSharingAPI.
		ChangeFileOwner(ctx).
		ChangeOwnerRequestDto(*body).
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
from docspace_api_sdk.api.files.sharing_api import SharingApi
from docspace_api_sdk.models import ChangeOwnerRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = SharingApi(api_client)

    body = ChangeOwnerRequestDto(user_id=UUID("9924256a-739c-462b-af15-e652a3b1b6eb"))

    result = api.change_file_owner(change_owner_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.SharingApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        SharingApi api = new SharingApi(apiClient);

        ChangeOwnerRequestDto body = new ChangeOwnerRequestDto()
                .userId(UUID.fromString("9924256a-739c-462b-af15-e652a3b1b6eb"));

        FileEntryBaseArrayWrapper result = api.changeFileOwner(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.SharingApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.ChangeOwnerRequestDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(SharingApi::class.java)

    val body = ChangeOwnerRequestDto(
        userId = UUID.fromString("9924256a-739c-462b-af15-e652a3b1b6eb")
    )

    val response = api.changeFileOwner(changeOwnerRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Files\SharingApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\ChangeOwnerRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new SharingApi(null, $config);

$body = (new ChangeOwnerRequestDto())
    ->setUserId("9924256a-739c-462b-af15-e652a3b1b6eb");

$result = $api->changeFileOwner(change_owner_request_dto: $body);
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

api = DocspaceApiSdk::Files::SharingApi.new

body = DocspaceApiSdk::ChangeOwnerRequestDto.new(user_id: '9924256a-739c-462b-af15-e652a3b1b6eb')

result = api.change_file_owner(change_owner_request_dto: body)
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

let body = ChangeOwnerRequestDto(
    userId: UUID(uuidString: "9924256a-739c-462b-af15-e652a3b1b6eb")!
)

let result = try await FilesSharingApi.changeFileOwner(
    changeOwnerRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    ChangeOwnerRequestDto,
    Configuration,
    SharingApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new SharingApi(config);

    const body: ChangeOwnerRequestDto = {
        userId: "9924256a-739c-462b-af15-e652a3b1b6eb",
    };

    const response = await api.changeFileOwner({ changeOwnerRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The rooms and files whose owner has been changed, as folder and file objects | [**FileEntryBaseArrayWrapper**](../../models/file-entry-base-array-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `userId`, or a third-party file identifier refers to a storage account that is not connected | - | - |
| **403** | The new owner is not an active account allowed to manage rooms or has not set up encryption keys for a listed private room, the caller may not change the owner of a listed entry, a listed folder lies outside the rooms and common sections, or a listed file is locked, being edited or lies outside the common section | - | - |
| **409** | The new owner holds no key for some encrypted files of a listed private room: `GET api/2.0/privacyroom/{roomId}/access/missing` names them, and the call can be repeated once their keys are written | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileEntryBaseArrayWrapper**](../../models/file-entry-base-array-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
