# updateUserStatus

> EmployeeFullArrayWrapper updateUserStatus(status, UpdateMembersRequestDto)

`PUT /api/2.0/people/status/{status}`

Change a user status

Enables or disables several accounts. A disabled account keeps its data and can be enabled later. The route accepts only `Active` and `Terminated`. Any other status returns 400. Requires a DocSpace admin. Other callers get 403. The call checks the whole list before it changes anything. If the list has a system or LDAP account, the portal owner, or the caller, the call returns 403. Only the portal owner can change a DocSpace admin. The call changes data. You can repeat it with the same body. Disabling ends all sessions of the account, frees its seat, and deletes its file keys of private rooms. If an account to disable owns a private room, the call returns 403 and changes nothing. Enabling takes a seat again. If the tariff or quota has no free seat, the call returns 402. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The call enables the accounts one by one, so a 402 leaves the earlier ones enabled. Enabling changes only disabled accounts. An account with no name and an unused invitation becomes `Pending`, not `Active`. So check `status` in the response. Deletion with `DELETE api/2.0/people/{userId}` requires the `Terminated` status.  Raises the `user.updated` webhook for every listed account, changed or not, and for none after a 402.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **status** | path | **EmployeeStatus** | The state to put the listed accounts into, taken from the route. Only `Active`, which enables an account, and `Terminated`, which disables it, are accepted; any other value is rejected with 400. | [required] [example: `Active`] [enum: `1`, `2`, `4`, `5`, `7`] |
| **UpdateMembersRequestDto** | body | [**UpdateMembersRequestDto**](../../models/update-members-request-dto.md) | The accounts to enable or disable. Only `userIds` is read by this operation; `resendAll` belongs to the invitation operations and is ignored here. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/people/status/1" \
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
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/people/status/1", requestOptions)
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

var api = new UserStatusApi(config);

var body = new UpdateMembersRequestDto();

var result = await api.UpdateUserStatusAsync(status: EmployeeStatus.Active, updateMembersRequestDto: body);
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

	body := docspace_api_sdk.NewUpdateMembersRequestDto()

	result, _, err := client.PeopleUserStatusAPI.
		UpdateUserStatus(ctx, docspace_api_sdk.EMPLOYEESTATUS_Active).
		UpdateMembersRequestDto(*body).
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
from docspace_api_sdk.api.people.user_status_api import UserStatusApi
from docspace_api_sdk.models import EmployeeStatus, UpdateMembersRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = UserStatusApi(api_client)

    body = UpdateMembersRequestDto()

    result = api.update_user_status(
        status=EmployeeStatus.Active,
        update_members_request_dto=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.People.UserStatusApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        UserStatusApi api = new UserStatusApi(apiClient);

        UpdateMembersRequestDto body = new UpdateMembersRequestDto();

        EmployeeFullArrayWrapper result = api.updateUserStatus(EmployeeStatus.Active, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.UserStatusApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.EmployeeStatus
import onlyoffice.docspace.api.sdk.models.UpdateMembersRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(UserStatusApi::class.java)

    val body = UpdateMembersRequestDto()

    val response = api.updateUserStatus(
        status = EmployeeStatus.Active,
        updateMembersRequestDto = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\People\UserStatusApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\EmployeeStatus;
use OpenAPI\Client\Model\UpdateMembersRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new UserStatusApi(null, $config);

$body = new UpdateMembersRequestDto();

$result = $api->updateUserStatus(
    status: EmployeeStatus::ACTIVE,
    update_members_request_dto: $body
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

api = DocspaceApiSdk::People::UserStatusApi.new

body = DocspaceApiSdk::UpdateMembersRequestDto.new

result = api.update_user_status(DocspaceApiSdk::EmployeeStatus::Active, body)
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

let body = UpdateMembersRequestDto()

let result = try await PeopleUserStatusApi.updateUserStatus(
    status: EmployeeStatus.Active,
    updateMembersRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    EmployeeStatus,
    UpdateMembersRequestDto,
    UserStatusApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new UserStatusApi(config);

    const body: UpdateMembersRequestDto = {};

    const response = await api.updateUserStatus({
        status: EmployeeStatus.Active,
        updateMembersRequestDto: body,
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
| **200** | The listed accounts with their statuses after the change | [**EmployeeFullArrayWrapper**](../../models/employee-full-array-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The requested status is neither Active nor Terminated | - | - |
| **402** | The tariff or the user quota does not allow enabling one more account, or the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows | - | - |
| **403** | No permissions to perform this action, the list names a system, LDAP, owner, self or DocSpace admin account, or an account to disable owns a private room | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**EmployeeFullArrayWrapper**](../../models/employee-full-array-wrapper.md)

## Authorization

[Basic](../people.md#basic), [OAuth2](../people.md#oauth2) (scopes: read, write), [ApiKeyBearer](../people.md#apikeybearer), [asc_auth_key](../people.md#asc_auth_key), [Bearer](../people.md#bearer), [OpenId](../people.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
