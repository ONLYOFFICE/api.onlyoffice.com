# addRoomGroup

> RoomGroupWrapper addRoomGroup(RoomGroupRequestDto)

`POST /api/2.0/files/group`

Add a new room group

Creates a room group, a personal collection of rooms with a name and an icon. Other members of the portal never see the group. Any signed-in user can call it, including a guest. The call checks read access to each listed room. It changes data. Do not repeat it. Each call creates another group. The call returns 400 for a blank or too long name, or an unknown icon. It also returns 400 if `searchArea` is not `Active`, `Forms`, or `PrivateRooms`. It also returns 400 for a malformed room identifier or a disconnected storage account. An empty `rooms` list returns 403. If no listed room can be added, the call creates no group. It returns 403 if a listed identifier exists but is not a room the caller can read. If all existing rooms are readable but in the other section, it returns 400. If no listed room exists, it returns 404. A string identifier that names no third-party storage also returns 404. If only some rooms can be added, the call creates the group with them but returns 403. So read `GET api/2.0/files/group` before you retry.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **RoomGroupRequestDto** | body | [**RoomGroupRequestDto**](../../models/room-group-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/group" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Client projects",
    "icon": "star",
    "rooms": [
      12,
      15,
      "folder-123-abc"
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
  "name": "Client projects",
  "icon": "star",
  "rooms": [
    12,
    15,
    "folder-123-abc"
  ]
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/group", requestOptions)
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

var api = new GroupsApi(config);

var body = new RoomGroupRequestDto(
    name: "Client projects",
    icon: "star",
    rooms: new List<DuplicateRequestDtoAllOfFileIds> { new DuplicateRequestDtoAllOfFileIds(12), new DuplicateRequestDtoAllOfFileIds(15), new DuplicateRequestDtoAllOfFileIds("folder-123-abc") });

var result = await api.AddRoomGroupAsync(roomGroupRequestDto: body);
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

	body := docspace_api_sdk.NewRoomGroupRequestDto(
		"Client projects",
		"star",
		[]docspace_api_sdk.DuplicateRequestDtoAllOfFileIds{{Int32: docspace_api_sdk.PtrInt32(12)}, {Int32: docspace_api_sdk.PtrInt32(15)}, {String: docspace_api_sdk.PtrString("folder-123-abc")}},
	)

	result, _, err := client.RoomsGroupsAPI.
		AddRoomGroup(ctx).
		RoomGroupRequestDto(*body).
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
from docspace_api_sdk.api.rooms.groups_api import GroupsApi
from docspace_api_sdk.models import (
    DuplicateRequestDtoAllOfFileIds,
    RoomGroupRequestDto,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = GroupsApi(api_client)

    body = RoomGroupRequestDto(
        name="Client projects",
        icon="star",
        rooms=[DuplicateRequestDtoAllOfFileIds(12), DuplicateRequestDtoAllOfFileIds(15), DuplicateRequestDtoAllOfFileIds("folder-123-abc")],
    )

    result = api.add_room_group(room_group_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Rooms.GroupsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        GroupsApi api = new GroupsApi(apiClient);

        RoomGroupRequestDto body = new RoomGroupRequestDto()
                .name("Client projects")
                .icon("star")
                .rooms(Arrays.asList(new DuplicateRequestDtoAllOfFileIds(), new DuplicateRequestDtoAllOfFileIds(), new DuplicateRequestDtoAllOfFileIds()));

        RoomGroupWrapper result = api.addRoomGroup(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Rooms.GroupsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.DuplicateRequestDtoAllOfFileIds
import onlyoffice.docspace.api.sdk.models.RoomGroupRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(GroupsApi::class.java)

    val body = RoomGroupRequestDto(
        name = "Client projects",
        icon = "star",
        rooms = listOf(DuplicateRequestDtoAllOfFileIds(), DuplicateRequestDtoAllOfFileIds(), DuplicateRequestDtoAllOfFileIds())
    )

    val response = api.addRoomGroup(roomGroupRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Rooms\GroupsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\RoomGroupRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new GroupsApi(null, $config);

$body = (new RoomGroupRequestDto())
    ->setName("Client projects")
    ->setIcon("star")
    ->setRooms([12, 15, "folder-123-abc"]);

$result = $api->addRoomGroup(room_group_request_dto: $body);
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

api = DocspaceApiSdk::Rooms::GroupsApi.new

body = DocspaceApiSdk::RoomGroupRequestDto.new(
  name: 'Client projects',
  icon: 'star',
  rooms: [12, 15, 'folder-123-abc']
)

result = api.add_room_group(room_group_request_dto: body)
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

let body = RoomGroupRequestDto(
    name: "Client projects",
    icon: "star",
    rooms: [DuplicateRequestDtoAllOfFileIds.typeInt(12), DuplicateRequestDtoAllOfFileIds.typeInt(15), DuplicateRequestDtoAllOfFileIds.typeString("folder-123-abc")]
)

let result = try await RoomsGroupsApi.addRoomGroup(
    roomGroupRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    GroupsApi,
    RoomGroupRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new GroupsApi(config);

    const body: RoomGroupRequestDto = {
        name: "Client projects",
        icon: "star",
        rooms: [12, 15, "folder-123-abc"],
    };

    const response = await api.addRoomGroup({ roomGroupRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The created room group with the rooms that were linked to it | [**RoomGroupWrapper**](../../models/room-group-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `name`, `icon` or `rooms`, the name is blank or longer than 128 characters, the icon is not a built-in cover, `searchArea` names a section other than `Active`, `Forms` and `PrivateRooms`, a room identifier is neither a positive number nor a non-numeric string, a third-party room identifier refers to a storage account that is not connected, or none of the listed rooms can be added and the existing ones all belong to the other section than `searchArea` | - | - |
| **403** | The `rooms` list is empty, the listed rooms exist but none of them is a room the caller can read, or only some of them could be added - the group is then created with those | - | - |
| **404** | None of the listed rooms exists, or a string room identifier does not name a third-party storage | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**RoomGroupWrapper**](../../models/room-group-wrapper.md)

## Authorization

[Basic](../rooms.md#basic), [OAuth2](../rooms.md#oauth2) (scopes: read, write), [ApiKeyBearer](../rooms.md#apikeybearer), [asc_auth_key](../rooms.md#asc_auth_key), [Bearer](../rooms.md#bearer), [OpenId](../rooms.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
