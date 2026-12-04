# setGroupManager

> GroupWrapper setGroupManager(id, SetManagerRequest)

`PUT /api/2.0/group/{id}/manager`

Set a group manager

Makes an account the manager of a group and replaces the previous manager. The account also becomes a member. The previous manager stays a member. Requires a DocSpace admin. Other callers get 403. A room admin can read groups but also gets 403 here. The call changes data. You can repeat it with the same body. If the account is a guest or disabled, the call changes nothing. The response is the group with its manager. The call returns 404 if no group has this ID or no account has `userId`. It also returns 400 if `userId` is missing. To change the members, use `PUT api/2.0/group/{id}/members`.  Raises the `group.updated` webhook only when the manager or the members change, without `user.*` webhooks for them.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **UUID** (uuid) | The ID of the group whose manager is set, taken from the route. It has to be a group that has not been deleted, otherwise the operation answers 404. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **SetManagerRequest** | body | [**SetManagerRequest**](../models/set-manager-request.md) | The account to make the manager of the group. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/group/00000000-0000-0000-0000-000000000000/manager" \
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
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/group/00000000-0000-0000-0000-000000000000/manager", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Group;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new GroupApi(config);

var body = new SetManagerRequest(userId: Guid.Parse("00000000-0000-0000-0000-000000000000"));

var result = await api.SetGroupManagerAsync(
    id: Guid.Parse("00000000-0000-0000-0000-000000000000"),
    setManagerRequest: body);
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

	body := docspace_api_sdk.NewSetManagerRequest("00000000-0000-0000-0000-000000000000")

	result, _, err := client.GroupAPI.
		SetGroupManager(ctx, "00000000-0000-0000-0000-000000000000").
		SetManagerRequest(*body).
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
from docspace_api_sdk.api.group.group_api import GroupApi
from docspace_api_sdk.models import SetManagerRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = GroupApi(api_client)

    body = SetManagerRequest(user_id=UUID("00000000-0000-0000-0000-000000000000"))

    result = api.set_group_manager(
        id=UUID("00000000-0000-0000-0000-000000000000"),
        set_manager_request=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Group.GroupApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        GroupApi api = new GroupApi(apiClient);

        SetManagerRequest body = new SetManagerRequest()
                .userId(UUID.fromString("00000000-0000-0000-0000-000000000000"));

        GroupWrapper result = api.setGroupManager(
                UUID.fromString("00000000-0000-0000-0000-000000000000"), // id
                body // setManagerRequest
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Group.GroupApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SetManagerRequest

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(GroupApi::class.java)

    val body = SetManagerRequest(
        userId = UUID.fromString("00000000-0000-0000-0000-000000000000")
    )

    val response = api.setGroupManager(
        id = UUID.fromString("00000000-0000-0000-0000-000000000000"),
        setManagerRequest = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Group\GroupApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\SetManagerRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new GroupApi(null, $config);

$body = (new SetManagerRequest())
    ->setUserId("00000000-0000-0000-0000-000000000000");

$result = $api->setGroupManager(
    id: "00000000-0000-0000-0000-000000000000",
    set_manager_request: $body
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

api = DocspaceApiSdk::Group::GroupApi.new

body = DocspaceApiSdk::SetManagerRequest.new(user_id: '00000000-0000-0000-0000-000000000000')

result = api.set_group_manager('00000000-0000-0000-0000-000000000000', body)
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

let body = SetManagerRequest(
    userId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!
)

let result = try await GroupApi.setGroupManager(
    id: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!,
    setManagerRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    GroupApi,
    SetManagerRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new GroupApi(config);

    const body: SetManagerRequest = { userId: "00000000-0000-0000-0000-000000000000" };

    const response = await api.setGroupManager({
        id: "00000000-0000-0000-0000-000000000000",
        setManagerRequest: body,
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
| **200** | The group with its new manager | [**GroupWrapper**](../models/group-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `userId` | - | - |
| **403** | No permissions to perform this action | - | - |
| **404** | No group has the specified ID, or no account has the specified userId | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**GroupWrapper**](../models/group-wrapper.md)

## Authorization

[Basic](group.md#basic), [OAuth2](group.md#oauth2) (scopes: read, write), [ApiKeyBearer](group.md#apikeybearer), [asc_auth_key](group.md#asc_auth_key), [Bearer](group.md#bearer), [OpenId](group.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
