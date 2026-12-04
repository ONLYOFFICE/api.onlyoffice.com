# logOutAllActiveConnectionsForUser

> logOutAllActiveConnectionsForUser(userId)

`PUT /api/2.0/security/activeconnections/logoutall/{userId}`

Log out a user everywhere

Ends all active connections of one portal user. Every token and cookie issued to that user before the call stops working. This cannot be undone. Any signed-in user can end their own connections, including a guest. Only a DocSpace admin can end the connections of another user. Other callers get 403. You can repeat the call. A user with no connections, or an unknown ID, also returns 200. The response has no body. If callers end their own connections, the response sets a new auth cookie, so they stay signed in. The account stays active, and the password stays valid. To keep the current connection, use `PUT api/2.0/security/activeconnections/logoutallexceptthis`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **userId** | path | **UUID** (uuid) | The portal account the operation acts on, by user ID as `GET api/2.0/people` reports it. Acting on an account other than the caller's own generally needs administrator rights. | [required] [example: `00000000-0000-0000-0000-000000000000`] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/security/activeconnections/logoutall/00000000-0000-0000-0000-000000000000" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/security/activeconnections/logoutall/00000000-0000-0000-0000-000000000000", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Security;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new ActiveConnectionsApi(config);

await api.LogOutAllActiveConnectionsForUserAsync(userId: Guid.Parse("00000000-0000-0000-0000-000000000000"));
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

	_, err := client.SecurityActiveConnectionsAPI.LogOutAllActiveConnectionsForUser(ctx, "00000000-0000-0000-0000-000000000000").Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.security.active_connections_api import ActiveConnectionsApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ActiveConnectionsApi(api_client)

    api.log_out_all_active_connections_for_user(user_id=UUID("00000000-0000-0000-0000-000000000000"))
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Security.ActiveConnectionsApi;
import org.openapitools.client.auth.HttpBearerAuth;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        ActiveConnectionsApi api = new ActiveConnectionsApi(apiClient);

        api.logOutAllActiveConnectionsForUser(UUID.fromString("00000000-0000-0000-0000-000000000000"));
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Security.ActiveConnectionsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(ActiveConnectionsApi::class.java)

    val response = api.logOutAllActiveConnectionsForUser(
        userId = UUID.fromString("00000000-0000-0000-0000-000000000000")
    )
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Security\ActiveConnectionsApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ActiveConnectionsApi(null, $config);

$api->logOutAllActiveConnectionsForUser(user_id: "00000000-0000-0000-0000-000000000000");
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

api = DocspaceApiSdk::Security::ActiveConnectionsApi.new

api.log_out_all_active_connections_for_user('00000000-0000-0000-0000-000000000000')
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

try await SecurityActiveConnectionsApi.logOutAllActiveConnectionsForUser(
    userId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    ActiveConnectionsApi,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ActiveConnectionsApi(config);

    await api.logOutAllActiveConnectionsForUser({
        userId: "00000000-0000-0000-0000-000000000000",
    });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The connections of that user have been closed; the response carries no content | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **403** | The caller is not a DocSpace administrator and the ID in the path is not their own | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **400** | Bad Request. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](../security.md#basic), [OAuth2](../security.md#oauth2) (scopes: read, write), [ApiKeyBearer](../security.md#apikeybearer), [asc_auth_key](../security.md#asc_auth_key), [Bearer](../security.md#bearer), [OpenId](../security.md#openid)

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json
