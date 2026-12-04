# createRoom

> FolderWrapper createRoom(CreateRoomRequestDto)

`POST /api/2.0/files/rooms`

Create a room

Creates a room in the Rooms section and returns it. The call creates an Instructions room, a Knowledge room, or an AI project in the AI rooms section instead. You cannot change `roomType` after this call. Requires a DocSpace admin or a room admin. Other callers get 403. At the room limit or on a restricted tariff, a user or a guest gets 402. It comes instead of the 403 for the user type, not of the other 403s. For AI rooms, the AI agent limit applies instead. The call changes data. Do not repeat it. Each call creates another room. A repeat with the same `logo` returns 404 but still creates a room. That room has no logo, tags, or primary external link. The call adds the tag names that the portal does not have yet. A public room and a form filling room get a primary external link. To invite members, use `PUT api/2.0/files/rooms/{id}/share` after this call. The call returns 400 if `title` is blank, `cover` is unknown, or `share` is not empty. It also returns 400 if `private` is set together with `indexing`, a lifetime, or a watermark. A private public room, form filling room, or AI agent also returns 400. Nothing is created then. A room of the AI rooms section also returns 400 with settings that do not apply to its type. The call returns 402 if the portal reached the room limit of its plan. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. AI rooms count toward the AI agent limit instead. A logo that does not fit into the storage quota also returns 402. The call returns 403 if `quota` is set while room quotas are turned off, or is over the portal limit. For AI rooms, the AI agent quota decides. It also returns 403 for a public room while the portal forbids external sharing. A private room also returns 403 if the caller has no encryption keys. It also returns 403 while the end-to-end encrypted rooms app is off. A Knowledge room returns 403 while vectorization is turned off. An AI project returns 403 while the portal has no AI service and no AI provider. It also returns 403 while AI features are turned off. If `logo.tmpFile` names no uploaded picture, or one already used, the call returns 404.  Raises the `room.created` webhook when `roomType` is not `AiRoom`. Raises the `agent.created` webhook instead when `roomType` is `AiRoom`, which creates an AI agent in the Rooms section.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **CreateRoomRequestDto** | body | [**CreateRoomRequestDto**](../models/create-room-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/rooms" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Project Alpha",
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
  "title": "Project Alpha",
  "roomType": 1
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/rooms", requestOptions)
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

var body = new CreateRoomRequestDto(title: "Project Alpha", roomType: RoomType.FillingFormsRoom);

var result = await api.CreateRoomAsync(createRoomRequestDto: body);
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

	body := docspace_api_sdk.NewCreateRoomRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Project Alpha")),
		docspace_api_sdk.ROOMTYPE_FillingFormsRoom,
	)

	result, _, err := client.RoomsAPI.
		CreateRoom(ctx).
		CreateRoomRequestDto(*body).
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
from docspace_api_sdk.models import CreateRoomRequestDto, RoomType

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = RoomsApi(api_client)

    body = CreateRoomRequestDto(title="Project Alpha", room_type=RoomType.FillingFormsRoom)

    result = api.create_room(create_room_request_dto=body)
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

        CreateRoomRequestDto body = new CreateRoomRequestDto()
                .title("Project Alpha")
                .roomType(RoomType.FillingFormsRoom);

        FolderWrapper result = api.createRoom(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.RoomsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CreateRoomRequestDto
import onlyoffice.docspace.api.sdk.models.RoomType

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(RoomsApi::class.java)

    val body = CreateRoomRequestDto(
        title = "Project Alpha",
        roomType = RoomType.FillingFormsRoom
    )

    val response = api.createRoom(createRoomRequestDto = body)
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
use OpenAPI\Client\Model\CreateRoomRequestDto;
use OpenAPI\Client\Model\RoomType;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new RoomsApi(null, $config);

$body = (new CreateRoomRequestDto())
    ->setTitle("Project Alpha")
    ->setRoomType(RoomType::FILLING_FORMS_ROOM);

$result = $api->createRoom(create_room_request_dto: $body);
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

body = DocspaceApiSdk::CreateRoomRequestDto.new(
  title: 'Project Alpha',
  room_type: DocspaceApiSdk::RoomType::FillingFormsRoom
)

result = api.create_room(create_room_request_dto: body)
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

let body = CreateRoomRequestDto(
    title: "Project Alpha",
    roomType: RoomType.FillingFormsRoom
)

let result = try await RoomsApi.createRoom(
    createRoomRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    CreateRoomRequestDto,
    RoomType,
    RoomsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new RoomsApi(config);

    const body: CreateRoomRequestDto = {
        title: "Project Alpha",
        roomType: RoomType.FillingFormsRoom,
    };

    const response = await api.createRoom({ createRoomRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The created room with its id, type, settings, logo and tags | [**FolderWrapper**](../models/folder-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `title` or `roomType`, `private` is set together with `indexing`, an enabled `lifetime` or an enabled `watermark`, or for a public room, a form filling room or an AI agent, `title` is blank or longer than 170 characters, `roomType` is not a known room type, `color` is not six hexadecimal digits, `cover` is longer than 50 characters or not a known cover, `share` is not empty, `lifetime` has an unknown `period` or a `value` outside 1-999, the `watermark` text is longer than 255 characters, `logo` has no `tmpFile`, a position outside 0-1280, a size outside 1-1280 or a position outside the uploaded picture, or a tag name is empty | - | - |
| **402** | The portal has reached the room limit of its pricing plan (for a room of the AI rooms section, the AI agent limit), its tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows, or the logo does not fit into the portal storage quota | - | - |
| **403** | The caller is a user or a guest, `roomType` is a public room while the portal forbids external sharing, `private` is set while the caller has no encryption keys, the connected document server cannot work with encrypted files or the end-to-end encrypted rooms app is off, `quota` is set while the storage quota for rooms (for a room of the AI rooms section, for AI agents) is turned off or exceeds the portal storage limit, `roomType` is a Knowledge room while vectorization is turned off, `roomType` is an AI project while the portal has no AI service and no AI provider or while AI features are turned off, or `logo.tmpFile` is not a picture the caller uploaded | - | - |
| **404** | `logo.tmpFile` names no uploaded picture, or one already used | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FolderWrapper**](../models/folder-wrapper.md)

## Authorization

[Basic](rooms.md#basic), [OAuth2](rooms.md#oauth2) (scopes: read, write), [ApiKeyBearer](rooms.md#apikeybearer), [asc_auth_key](rooms.md#asc_auth_key), [Bearer](rooms.md#bearer), [OpenId](rooms.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
