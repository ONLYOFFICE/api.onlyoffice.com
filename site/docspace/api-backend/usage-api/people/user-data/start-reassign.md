# startReassign

> TaskProgressResponseWrapper startReassign(StartReassignRequestDto)

`POST /api/2.0/people/reassign/start`

Start the data reassignment

Starts a job that moves the data of a disabled user to another user. The job moves the rooms, third-party storage accounts, and files of the source. A private room moves only to a recipient or, failing that, the portal owner who holds an encryption key. Otherwise it stays with the source, and `keptPrivateRoomIds` of the progress names it. Files and folders that the source shared from the personal section move to a new folder of the recipient. First, disable the source account through `PUT api/2.0/people/status/{status}`. To check whether any data needs to move, use `GET api/2.0/people/reassign/necessary`. Requires a DocSpace admin or a People administrator. Other callers get 403. Only the portal owner can move the data of a DocSpace admin or People administrator. Other callers get 400 for such a source. The call queues work. Repeat `GET api/2.0/people/reassign/progress/{userId}` with the source ID until `isCompleted` is true. While a job for the source runs, a repeated call returns that job and starts nothing new. After the job ends, a repeated call starts a new job. The portal then emails the caller again. If the job deleted the source profile, a repeated call returns 400. If `deleteProfile` is true, the job also deletes the other personal files of the source, then the profile. It also deletes the chat threads the source created in AI projects, with their files. This cannot be undone. Otherwise, the source keeps the personal files that it did not share. It also keeps its chat threads in AI projects of other owners. The job deletes its threads in the AI projects that move to the recipient. Files inside an AI project keep their creator. The portal emails the caller when the job succeeds or fails. The call returns 400 if the recipient is unknown or is not an active room admin or DocSpace admin. It also returns 400 if the source is unknown, a system account, the portal owner, the caller, or not disabled.  Raises the `user.deleted` webhook when `deleteProfile` is true and the job succeeds. Raises the `folder.created` webhook when the job creates a folder for shared files, but not `room.updated` for moved rooms.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **StartReassignRequestDto** | body | [**StartReassignRequestDto**](../../models/start-reassign-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/people/reassign/start" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "fromUserId": "00000000-0000-0000-0000-000000000000",
    "toUserId": "11111111-1111-1111-1111-111111111111"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "fromUserId": "00000000-0000-0000-0000-000000000000",
  "toUserId": "11111111-1111-1111-1111-111111111111"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/people/reassign/start", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.People;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new UserDataApi(config);

var body = new StartReassignRequestDto(
    fromUserId: Guid.Parse("00000000-0000-0000-0000-000000000000"),
    toUserId: Guid.Parse("11111111-1111-1111-1111-111111111111"));

var result = await api.StartReassignAsync(startReassignRequestDto: body);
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

	body := docspace_api_sdk.NewStartReassignRequestDto(
		"00000000-0000-0000-0000-000000000000",
		"11111111-1111-1111-1111-111111111111",
	)

	result, _, err := client.PeopleUserDataAPI.
		StartReassign(ctx).
		StartReassignRequestDto(*body).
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
from docspace_api_sdk.api.people.user_data_api import UserDataApi
from docspace_api_sdk.models import StartReassignRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = UserDataApi(api_client)

    body = StartReassignRequestDto(
        from_user_id=UUID("00000000-0000-0000-0000-000000000000"),
        to_user_id=UUID("11111111-1111-1111-1111-111111111111"),
    )

    result = api.start_reassign(start_reassign_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.People.UserDataApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        UserDataApi api = new UserDataApi(apiClient);

        StartReassignRequestDto body = new StartReassignRequestDto()
                .fromUserId(UUID.fromString("00000000-0000-0000-0000-000000000000"))
                .toUserId(UUID.fromString("11111111-1111-1111-1111-111111111111"));

        TaskProgressResponseWrapper result = api.startReassign(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.UserDataApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.StartReassignRequestDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(UserDataApi::class.java)

    val body = StartReassignRequestDto(
        fromUserId = UUID.fromString("00000000-0000-0000-0000-000000000000"),
        toUserId = UUID.fromString("11111111-1111-1111-1111-111111111111")
    )

    val response = api.startReassign(startReassignRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\People\UserDataApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\StartReassignRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new UserDataApi(null, $config);

$body = (new StartReassignRequestDto())
    ->setFromUserId("00000000-0000-0000-0000-000000000000")
    ->setToUserId("11111111-1111-1111-1111-111111111111");

$result = $api->startReassign(start_reassign_request_dto: $body);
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

api = DocspaceApiSdk::People::UserDataApi.new

body = DocspaceApiSdk::StartReassignRequestDto.new(
  from_user_id: '00000000-0000-0000-0000-000000000000',
  to_user_id: '11111111-1111-1111-1111-111111111111'
)

result = api.start_reassign(start_reassign_request_dto: body)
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

let body = StartReassignRequestDto(
    fromUserId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!,
    toUserId: UUID(uuidString: "11111111-1111-1111-1111-111111111111")!
)

let result = try await PeopleUserDataApi.startReassign(
    startReassignRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    StartReassignRequestDto,
    UserDataApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new UserDataApi(config);

    const body: StartReassignRequestDto = {
        fromUserId: "00000000-0000-0000-0000-000000000000",
        toUserId: "11111111-1111-1111-1111-111111111111",
    };

    const response = await api.startReassign({ startReassignRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The state of the queued reassignment | [**TaskProgressResponseWrapper**](../../models/task-progress-response-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `fromUserId` or `toUserId`, the destination user does not exist or is not an active room or DocSpace admin, or the source user does not exist, is a system account, the portal owner, the caller, is not disabled, or is a DocSpace or People administrator while the caller is not the portal owner | - | - |
| **403** | The caller is neither a DocSpace admin nor a People administrator | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**TaskProgressResponseWrapper**](../../models/task-progress-response-wrapper.md)

## Authorization

[Basic](../people.md#basic), [OAuth2](../people.md#oauth2) (scopes: read, write), [ApiKeyBearer](../people.md#apikeybearer), [asc_auth_key](../people.md#asc_auth_key), [Bearer](../people.md#bearer), [OpenId](../people.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
