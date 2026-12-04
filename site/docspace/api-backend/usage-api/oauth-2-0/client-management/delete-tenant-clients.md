# deleteTenantClients

> deleteTenantClients()

`DELETE /api/2.0/oauth2/clients/tenant`

Delete all tenant OAuth2 clients

Deletes every client registered in the current tenant and answers 200 with an empty body. Only an administrator may call it - for a plain user or a guest it is refused with 403 - and it removes the clients of all users of the tenant, not only those of the caller. The authorizations and consents of the deleted clients are cleaned up asynchronously on the authorization service, and the tenant's client cache is dropped as part of the call. Concurrent modification that survives the retries is reported as 400. The operation cannot be undone, and the response does not say how many clients were removed.

## Parameters
This endpoint does not need any parameter.

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X DELETE "https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/tenant" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/tenant", requestOptions)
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

await api.DeleteTenantClientsAsync();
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

	_, err := client.OAuth20ClientManagementAPI.DeleteTenantClients(ctx).Execute()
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

    api.delete_tenant_clients()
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

        api.deleteTenantClients();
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

    val response = api.deleteTenantClients()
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

$api->deleteTenantClients();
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

api.delete_tenant_clients
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Cookie": "x-signature=YOUR_X_SIGNATURE"]
)

try await OAuth20ClientManagementApi.deleteTenantClients(apiConfiguration: config)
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

    await api.deleteTenantClients();
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Client successfully deleted | - | - |
| **400** | The clients could not be deleted because of concurrent modification | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **403** | Insufficient permissions to delete tenant clients | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **429** | Too many requests - rate limit exceeded | [**ProblemDetail**](../../models/problem-detail.md) | - |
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
