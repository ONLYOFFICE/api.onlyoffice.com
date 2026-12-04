# createRoomThirdParty

> ThirdPartyFolderWrapper createRoomThirdParty(id, CreateThirdPartyRoomRequest)

`POST /api/2.0/files/rooms/thirdparty/{id}`

Create a third-party room

Creates a room in the Rooms section from a folder of a connected third-party storage account. The files of the room stay in that storage. First, connect the storage account for rooms with `POST api/2.0/files/thirdparty`. Requires a DocSpace admin or a room admin who connected this storage account. Other callers get 403. The call changes data. One storage account backs only one room. So a repeated call returns 403. With `createAsNewFolder`, the room is a new subfolder named after `title`. Otherwise the folder from the path becomes the room, and the call ignores `tags` and `logo`. The call ignores `indexing` and `denyDownload` in both modes. A public room and a form filling room get a primary external link. To read it, use `GET api/2.0/files/rooms/{id}/link`. The call returns 400 if the storage account is not connected. It returns 402 if the portal reached the room limit of its plan. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It returns 403 if the storage account was not connected for rooms. It also returns 403 for a public room while the portal forbids external sharing. A room type of the AI rooms section also returns 403. With `createAsNewFolder`, a subfolder that cannot be created also returns 403. If a storage other than SharePoint is full, the call can return 400 instead. The user has to free up space there first. If `id` is not a folder of a connected storage account, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **String** | The identifier of the folder in the connected third-party storage that becomes the room, or receives it as a subfolder. Folder identifiers of a connected account are strings and are returned by the folder listings of that account. | [required] [example: `box-12-\|280143035119`] |
| **CreateThirdPartyRoomRequest** | body | [**CreateThirdPartyRoomRequest**](../models/create-third-party-room-request.md) | The settings of the room to be created out of the folder. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/rooms/thirdparty/box-12-%7C280143035119" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Third-party project room",
    "roomType": 1
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "title": "Third-party project room",
  "roomType": 1
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/rooms/thirdparty/box-12-%7C280143035119", requestOptions)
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

var body = new CreateThirdPartyRoomRequest(
    title: "Third-party project room",
    roomType: RoomType.FillingFormsRoom);

var result = await api.CreateRoomThirdPartyAsync(
    id: "box-12-|280143035119",
    createThirdPartyRoomRequest: body);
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

	body := docspace_api_sdk.NewCreateThirdPartyRoomRequest(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Third-party project room")),
		docspace_api_sdk.ROOMTYPE_FillingFormsRoom,
	)

	result, _, err := client.RoomsAPI.
		CreateRoomThirdParty(ctx, "box-12-|280143035119").
		CreateThirdPartyRoomRequest(*body).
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
from docspace_api_sdk.api.rooms.rooms_api import RoomsApi
from docspace_api_sdk.models import CreateThirdPartyRoomRequest, RoomType

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = RoomsApi(api_client)

    body = CreateThirdPartyRoomRequest(
        title="Third-party project room",
        room_type=RoomType.FillingFormsRoom,
    )

    result = api.create_room_third_party(
        id="box-12-|280143035119",
        create_third_party_room_request=body,
    )
    print(result)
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

        CreateThirdPartyRoomRequest body = new CreateThirdPartyRoomRequest()
                .title("Third-party project room")
                .roomType(RoomType.FillingFormsRoom);

        ThirdPartyFolderWrapper result = api.createRoomThirdParty("box-12-|280143035119", body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.RoomsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CreateThirdPartyRoomRequest
import onlyoffice.docspace.api.sdk.models.RoomType

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(RoomsApi::class.java)

    val body = CreateThirdPartyRoomRequest(
        title = "Third-party project room",
        roomType = RoomType.FillingFormsRoom
    )

    val response = api.createRoomThirdParty(
        id = "box-12-|280143035119",
        createThirdPartyRoomRequest = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Rooms\RoomsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\CreateThirdPartyRoomRequest;
use OpenAPI\Client\Model\RoomType;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new RoomsApi(null, $config);

$body = (new CreateThirdPartyRoomRequest())
    ->setTitle("Third-party project room")
    ->setRoomType(RoomType::FILLING_FORMS_ROOM);

$result = $api->createRoomThirdParty(
    id: "box-12-|280143035119",
    create_third_party_room_request: $body
);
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

api = DocspaceApiSdk::Rooms::RoomsApi.new

body = DocspaceApiSdk::CreateThirdPartyRoomRequest.new(
  title: 'Third-party project room',
  room_type: DocspaceApiSdk::RoomType::FillingFormsRoom
)

result = api.create_room_third_party('box-12-|280143035119', body)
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

let body = CreateThirdPartyRoomRequest(
    title: "Third-party project room",
    roomType: RoomType.FillingFormsRoom
)

let result = try await RoomsApi.createRoomThirdParty(
    id: "box-12-|280143035119",
    createThirdPartyRoomRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    CreateThirdPartyRoomRequest,
    RoomType,
    RoomsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new RoomsApi(config);

    const body: CreateThirdPartyRoomRequest = {
        title: "Third-party project room",
        roomType: RoomType.FillingFormsRoom,
    };

    const response = await api.createRoomThirdParty({
        id: "box-12-|280143035119",
        createThirdPartyRoomRequest: body,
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
| **200** | The room created out of the third-party folder, with string identifiers | [**ThirdPartyFolderWrapper**](../models/third-party-folder-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `title` or `roomType`, `private` is set, which a third-party storage does not support, `roomType` is not a known room type, `logo` has no `tmpFile`, a position outside 0-1280 or a size outside 1-1280, or the identifier refers to a storage account that is not connected, or, with `createAsNewFolder`, the connected storage, other than SharePoint, has no free space left in its own account for the subfolder; free up space there and repeat the call | - | - |
| **402** | The portal has reached the room limit of its pricing plan, or its tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows | - | - |
| **403** | The caller is not the account that connected the storage or may not create rooms, the storage account was not connected for room storage or already backs a room, the room would be public while the portal forbids external sharing, or, with `createAsNewFolder`, the subfolder cannot be created, as when `title` is blank, `cover` is not a known cover, a tag name is empty or the logo cannot be applied | - | - |
| **404** | `id` is not a folder of a connected third-party storage: a plain number, an identifier with a storage type the portal does not know, or a folder the storage does not have | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**ThirdPartyFolderWrapper**](../models/third-party-folder-wrapper.md)

## Authorization

[Basic](rooms.md#basic), [OAuth2](rooms.md#oauth2) (scopes: read, write), [ApiKeyBearer](rooms.md#apikeybearer), [asc_auth_key](rooms.md#asc_auth_key), [Bearer](rooms.md#bearer), [OpenId](rooms.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
