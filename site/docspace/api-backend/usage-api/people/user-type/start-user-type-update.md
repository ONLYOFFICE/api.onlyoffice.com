# startUserTypeUpdate

> TaskProgressResponseWrapper startUserTypeUpdate(StartUpdateUserTypeDto)

`POST /api/2.0/people/type`

Start updating user type

Starts a job that changes an account to `Guest` or `User`. The same job moves the rooms and shared files of the account to another admin. Changing an account to `Guest` also removes it from every AI project. The job deletes its chat threads there, with their files. For other types, use `PUT api/2.0/people/type/{type}`. Any other type returns 400. Requires a room admin or a DocSpace admin. Other callers get 403. A room admin also gets 403 for a guest they are not related to, such as one another member invited. The `Guest` type also returns 403 if the portal does not allow inviting guests. Only the portal owner can change a DocSpace admin. Otherwise the call returns 400. The call also returns 400 for a system or disabled account, or for the account of the caller. The recipient is `reassignUserId`, or the caller if it is empty. It must be an active room admin or DocSpace admin, other than the account. Otherwise the call returns 400. A new guest leaves every private room. The recipient gets its own private rooms. Its file keys and key pair are deleted, and a later type change restores none of it. If the recipient lacks an encryption key or a key of an encrypted file there, the call returns 403. The call queues work. While the job runs, a repeated call returns its state and starts nothing. After the job ends, a repeat starts a new job, which emails the caller again. Poll `GET api/2.0/people/type/progress/{userId}` until `isCompleted` is true. To cancel the job, use `PUT api/2.0/people/type/terminate`. A failure inside the job shows in `error` of the progress, not as a status code. Terminating the job after it took a user out of private rooms brings back no room, key, or key pair.  Raises the `user.updated` webhook once the queued type change succeeds, not when it is cancelled or fails. Raises the `room.updated` webhook for every room of the account, once the job moves it to the recipient. Raises the `agent.updated` webhook instead for an AI agent the account owns.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **StartUpdateUserTypeDto** | body | [**StartUpdateUserTypeDto**](../../models/start-update-user-type-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/people/type" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/people/type", requestOptions)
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

var api = new UserTypeApi(config);

var body = new StartUpdateUserTypeDto();

var result = await api.StartUserTypeUpdateAsync(startUpdateUserTypeDto: body);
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

	body := docspace_api_sdk.NewStartUpdateUserTypeDto()

	result, _, err := client.PeopleUserTypeAPI.
		StartUserTypeUpdate(ctx).
		StartUpdateUserTypeDto(*body).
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
from docspace_api_sdk.api.people.user_type_api import UserTypeApi
from docspace_api_sdk.models import StartUpdateUserTypeDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = UserTypeApi(api_client)

    body = StartUpdateUserTypeDto()

    result = api.start_user_type_update(start_update_user_type_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.People.UserTypeApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        UserTypeApi api = new UserTypeApi(apiClient);

        StartUpdateUserTypeDto body = new StartUpdateUserTypeDto();

        TaskProgressResponseWrapper result = api.startUserTypeUpdate(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.UserTypeApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.StartUpdateUserTypeDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(UserTypeApi::class.java)

    val body = StartUpdateUserTypeDto()

    val response = api.startUserTypeUpdate(startUpdateUserTypeDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\People\UserTypeApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\StartUpdateUserTypeDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new UserTypeApi(null, $config);

$body = new StartUpdateUserTypeDto();

$result = $api->startUserTypeUpdate(start_update_user_type_dto: $body);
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

api = DocspaceApiSdk::People::UserTypeApi.new

body = DocspaceApiSdk::StartUpdateUserTypeDto.new

result = api.start_user_type_update(start_update_user_type_dto: body)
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

let body = StartUpdateUserTypeDto()

let result = try await PeopleUserTypeApi.startUserTypeUpdate(
    startUpdateUserTypeDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    StartUpdateUserTypeDto,
    UserTypeApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new UserTypeApi(config);

    const body: StartUpdateUserTypeDto = {};

    const response = await api.startUserTypeUpdate({ startUpdateUserTypeDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The state of the queued user type change | [**TaskProgressResponseWrapper**](../../models/task-progress-response-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The requested type is neither Guest nor User, the account is a system account, disabled or the caller, the recipient is the same account or is not an active admin, or a non-owner tried to convert a DocSpace admin | - | - |
| **403** | The caller may not change account types or cannot see the account, the portal does not allow guests for `Guest`, or the recipient cannot take a private room of the account: no encryption key or a missing key of an encrypted file | - | - |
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
