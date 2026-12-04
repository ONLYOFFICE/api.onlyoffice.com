# revokeUserClient

> revokeUserClient(clientId)

`DELETE /api/2.0/oauth2/clients/{clientId}/revoke`

Revoke client consent

Revokes the calling user's own consent for one client and answers 200 with an empty body. It touches only the caller's grant: other users keep their consents and the client itself stays registered. Guests may call it as well as users and administrators, because it can never reach anyone else's data. The revocation is carried out by the authorization service over gRPC, so a service that reports nothing was revoked produces 400 and a service that cannot be reached produces 503. Once it succeeds the user has to authorize the client again before it can act on their behalf.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **clientId** | path | **String** | ID of the client to revoke consent for | [required] [example: `6c7cf17b-1bd3-47d5-94c6-be2d3570e168`] [minLength: 1] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X DELETE "https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168/revoke" \
  -b "x-signature=YOUR_X_SIGNATURE"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Cookie", "x-signature=YOUR_X_SIGNATURE");

const requestOptions = {
  method: "DELETE",
  headers: myHeaders,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168/revoke", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.OAuth20;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    DefaultHeaders = new Dictionary<string, string> { ["Cookie"] = "x-signature=YOUR_X_SIGNATURE" }
};

var api = new ClientManagementApi(config);

await api.RevokeUserClientAsync(clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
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
	cfg.AddDefaultHeader("Cookie", "x-signature=YOUR_X_SIGNATURE")

	client := docspace_api_sdk.NewAPIClient(cfg)
	ctx := context.Background()

	_, err := client.OAuth20ClientManagementAPI.RevokeUserClient(ctx, "6c7cf17b-1bd3-47d5-94c6-be2d3570e168").Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.o_auth20.client_management_api import ClientManagementApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
)

with ApiClient(configuration, cookie="x-signature=YOUR_X_SIGNATURE") as api_client:
    api = ClientManagementApi(api_client)

    api.revoke_user_client(client_id="6c7cf17b-1bd3-47d5-94c6-be2d3570e168")
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.OAuth20.ClientManagementApi;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        apiClient.addDefaultCookie("x-signature", "YOUR_X_SIGNATURE");

        ClientManagementApi api = new ClientManagementApi(apiClient);

        api.revokeUserClient("6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.ClientManagementApi
import onlyoffice.docspace.api.sdk.auth.ApiKeyAuth
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")
        .addAuthorization("x-signature", ApiKeyAuth(location = "cookie", paramName = "x-signature", apiKey = "YOUR_X_SIGNATURE"))

    val api = apiClient.createService(ClientManagementApi::class.java)

    val response = api.revokeUserClient(clientId = "6c7cf17b-1bd3-47d5-94c6-be2d3570e168")
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use GuzzleHttp\Client;
use OpenAPI\Client\Api\OAuth20\ClientManagementApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$client = new Client(["headers" => ["Cookie" => "x-signature=YOUR_X_SIGNATURE"]]);
$api = new ClientManagementApi($client, $config);

$api->revokeUserClient(client_id: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
```

</TabItem>
<TabItem value="ruby" label="Ruby">

```ruby
require 'docspace-api-sdk'

DocspaceApiSdk.configure do |config|
  config.scheme = 'https'
  config.host = 'yourportal.onlyoffice.com'
  config.api_key['x-signature'] = 'YOUR_X_SIGNATURE'
end

api = DocspaceApiSdk::OAuth20::ClientManagementApi.new

api.revoke_user_client('6c7cf17b-1bd3-47d5-94c6-be2d3570e168')
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Cookie": "x-signature=YOUR_X_SIGNATURE"]
)

try await OAuth20ClientManagementApi.revokeUserClient(
    clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    ClientManagementApi,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        baseOptions: { headers: { Cookie: "x-signature=YOUR_X_SIGNATURE" } },
    });

    const api = new ClientManagementApi(config);

    await api.revokeUserClient({ clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168" });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Client consent successfully revoked | - | - |
| **400** | The client ID is blank, or the authorization service reported that the consent was not revoked | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **403** | Insufficient permissions to revoke consent | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **429** | Too many requests - rate limit exceeded | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **503** | Authorization service unavailable | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **500** | Internal server error occurred | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **405** | The HTTP method is not allowed for this path | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **406** | The Accept header does not allow application/json | [**ProblemDetail**](../../models/problem-detail.md) | - |

## Return type

null (empty response body)

## Authorization

[x-signature](../oauth-2-0.md#x-signature)

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json
