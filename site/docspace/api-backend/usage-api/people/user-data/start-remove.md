# startRemove

> TaskProgressResponseWrapper startRemove(TerminateRequestDto)

`POST /api/2.0/people/remove/start`

Start the data deletion

Starts a job that deletes the data and the profile of a disabled user. The job deletes the personal files of the account. It also deletes the account's chat threads in AI projects, with their files. It moves the rooms and third-party storage accounts to the caller. A private room moves only to the caller or, failing that, the portal owner who holds an encryption key. Otherwise it stays with the account, and `keptPrivateRoomIds` of the progress names it. Files and folders that the account shared from the personal section move to a new folder of the caller. First, disable the account through `PUT api/2.0/people/status/{status}`. Requires a DocSpace admin or a People administrator. Other callers get 403. A People administrator who is not a DocSpace admin cannot delete the data of a room admin. Only the portal owner can delete the data of a DocSpace admin or People administrator. Other callers get 403 for it. The call queues work, and the deletion cannot be undone. Repeat `GET api/2.0/people/remove/progress/{userId}` with the same user ID until `isCompleted` is true. While a job for the account runs, a repeated call returns that job and starts nothing new. After the job succeeds, a repeated call returns 400. After a failed job, a repeated call starts a new one. The portal emails the caller when the job succeeds or fails. To cancel a running job, use `PUT api/2.0/people/remove/terminate`. To move the data to a user you choose, use `POST api/2.0/people/reassign/start` instead. The call returns 400 if the user is unknown, the portal owner, the caller, or not disabled.  Raises the `folder.created` webhook when the job moves shared files to a new folder of the caller, but no `user.deleted`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **TerminateRequestDto** | body | [**TerminateRequestDto**](../../models/terminate-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/people/remove/start" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "00000000-0000-0000-0000-000000000000"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "userId": "00000000-0000-0000-0000-000000000000"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/people/remove/start", requestOptions)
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

var body = new TerminateRequestDto(userId: Guid.Parse("00000000-0000-0000-0000-000000000000"));

var result = await api.StartRemoveAsync(terminateRequestDto: body);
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

	body := docspace_api_sdk.NewTerminateRequestDto("00000000-0000-0000-0000-000000000000")

	result, _, err := client.PeopleUserDataAPI.
		StartRemove(ctx).
		TerminateRequestDto(*body).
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
from docspace_api_sdk.models import TerminateRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = UserDataApi(api_client)

    body = TerminateRequestDto(user_id=UUID("00000000-0000-0000-0000-000000000000"))

    result = api.start_remove(terminate_request_dto=body)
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

        TerminateRequestDto body = new TerminateRequestDto()
                .userId(UUID.fromString("00000000-0000-0000-0000-000000000000"));

        TaskProgressResponseWrapper result = api.startRemove(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.UserDataApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.TerminateRequestDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(UserDataApi::class.java)

    val body = TerminateRequestDto(
        userId = UUID.fromString("00000000-0000-0000-0000-000000000000")
    )

    val response = api.startRemove(terminateRequestDto = body)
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
use OpenAPI\Client\Model\TerminateRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new UserDataApi(null, $config);

$body = (new TerminateRequestDto())
    ->setUserId("00000000-0000-0000-0000-000000000000");

$result = $api->startRemove(terminate_request_dto: $body);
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

body = DocspaceApiSdk::TerminateRequestDto.new(user_id: '00000000-0000-0000-0000-000000000000')

result = api.start_remove(terminate_request_dto: body)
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

let body = TerminateRequestDto(
    userId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!
)

let result = try await PeopleUserDataApi.startRemove(
    terminateRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    TerminateRequestDto,
    UserDataApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new UserDataApi(config);

    const body: TerminateRequestDto = { userId: "00000000-0000-0000-0000-000000000000" };

    const response = await api.startRemove({ terminateRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The state of the queued deletion | [**TaskProgressResponseWrapper**](../../models/task-progress-response-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `userId`, no user has the specified ID, or the account is the portal owner, the caller, or is not disabled | - | - |
| **403** | The caller is neither a DocSpace admin nor a People administrator, the account is a room admin and the caller is not a DocSpace admin, or the account is a DocSpace admin or a People administrator and the caller is not the portal owner | - | - |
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
