# updateClient

> updateClient(clientId, UpdateClientRequest)

`PUT /api/2.0/oauth2/clients/{clientId}`

Update an existing OAuth2 client

Updates the mutable settings of an existing client and answers 200 with an empty body. Only the fields carried in the request body change; the client ID, the secret, the tenant and the creator cannot be changed this way. An administrator may update any client of the tenant, a plain user only the clients they created, and a client the caller may not see is reported as not found rather than as forbidden. The write runs under optimistic locking and is retried a few times, so a request that still loses the race is rejected with 400 instead of silently overwriting a concurrent change. Nothing is returned in the body - read the client back to see the stored result.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **clientId** | path | **String** | ID of the client to update | [required] [example: `6c7cf17b-1bd3-47d5-94c6-be2d3570e168`] [minLength: 1] |
| **UpdateClientRequest** | body | [**UpdateClientRequest**](../../models/update-client-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168" \
  -b "x-signature=YOUR_X_SIGNATURE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Client",
    "logo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "scopes": [
      "YOUR_SCOPES"
    ],
    "allowed_origins": [
      "YOUR_ALLOWED_ORIGINS"
    ],
    "redirect_uris": [
      "YOUR_REDIRECT_URIS"
    ]
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Cookie", "x-signature=YOUR_X_SIGNATURE");

const raw = JSON.stringify({
  "name": "Updated Client",
  "logo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "scopes": [
    "YOUR_SCOPES"
  ],
  "allowed_origins": [
    "YOUR_ALLOWED_ORIGINS"
  ],
  "redirect_uris": [
    "YOUR_REDIRECT_URIS"
  ]
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.OAuth20;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    DefaultHeaders = new Dictionary<string, string> { ["Cookie"] = "x-signature=YOUR_X_SIGNATURE" }
};

var api = new ClientManagementApi(config);

var body = new UpdateClientRequest(
    name: "Updated Client",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    scopes: new List<string> { "YOUR_SCOPES" },
    allowedOrigins: new List<string> { "YOUR_ALLOWED_ORIGINS" },
    redirectUris: new List<string> { "YOUR_REDIRECT_URIS" });

await api.UpdateClientAsync(
    clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    updateClientRequest: body);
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

	body := docspace_api_sdk.NewUpdateClientRequest(
		"Updated Client",
		"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
		[]string{"YOUR_SCOPES"},
		[]string{"YOUR_ALLOWED_ORIGINS"},
		[]string{"YOUR_REDIRECT_URIS"},
	)

	_, err := client.OAuth20ClientManagementAPI.
		UpdateClient(ctx, "6c7cf17b-1bd3-47d5-94c6-be2d3570e168").
		UpdateClientRequest(*body).
		Execute()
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
from docspace_api_sdk.models import UpdateClientRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
)

with ApiClient(configuration, cookie="x-signature=YOUR_X_SIGNATURE") as api_client:
    api = ClientManagementApi(api_client)

    body = UpdateClientRequest(
        name="Updated Client",
        logo="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        scopes=["YOUR_SCOPES"],
        allowed_origins=["YOUR_ALLOWED_ORIGINS"],
        redirect_uris=["YOUR_REDIRECT_URIS"],
    )

    api.update_client(
        client_id="6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
        update_client_request=body,
    )
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.OAuth20.ClientManagementApi;
import org.openapitools.client.model.*;

import java.util.Arrays;
import java.util.LinkedHashSet;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        apiClient.addDefaultCookie("x-signature", "YOUR_X_SIGNATURE");

        ClientManagementApi api = new ClientManagementApi(apiClient);

        UpdateClientRequest body = new UpdateClientRequest()
                .name("Updated Client")
                .logo("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==")
                .scopes(new LinkedHashSet<>(Arrays.asList("YOUR_SCOPES")))
                .allowedOrigins(new LinkedHashSet<>(Arrays.asList("YOUR_ALLOWED_ORIGINS")))
                .redirectUris(new LinkedHashSet<>(Arrays.asList("YOUR_REDIRECT_URIS")));

        api.updateClient("6c7cf17b-1bd3-47d5-94c6-be2d3570e168", body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.ClientManagementApi
import onlyoffice.docspace.api.sdk.auth.ApiKeyAuth
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.UpdateClientRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")
        .addAuthorization("x-signature", ApiKeyAuth(location = "cookie", paramName = "x-signature", apiKey = "YOUR_X_SIGNATURE"))

    val api = apiClient.createService(ClientManagementApi::class.java)

    val body = UpdateClientRequest(
        name = "Updated Client",
        logo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        scopes = setOf("YOUR_SCOPES"),
        allowedOrigins = setOf("YOUR_ALLOWED_ORIGINS"),
        redirectUris = setOf("YOUR_REDIRECT_URIS")
    )

    val response = api.updateClient(
        clientId = "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
        updateClientRequest = body
    )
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
use OpenAPI\Client\Model\UpdateClientRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$client = new Client(["headers" => ["Cookie" => "x-signature=YOUR_X_SIGNATURE"]]);
$api = new ClientManagementApi($client, $config);

$body = (new UpdateClientRequest())
    ->setName("Updated Client")
    ->setLogo("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==")
    ->setScopes(["YOUR_SCOPES"])
    ->setAllowedOrigins(["YOUR_ALLOWED_ORIGINS"])
    ->setRedirectUris(["YOUR_REDIRECT_URIS"]);

$api->updateClient(
    client_id: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    update_client_request: $body
);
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

body = DocspaceApiSdk::UpdateClientRequest.new(
  name: 'Updated Client',
  logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  scopes: ['YOUR_SCOPES'],
  allowed_origins: ['YOUR_ALLOWED_ORIGINS'],
  redirect_uris: ['YOUR_REDIRECT_URIS']
)

api.update_client('6c7cf17b-1bd3-47d5-94c6-be2d3570e168', body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Cookie": "x-signature=YOUR_X_SIGNATURE"]
)

let body = UpdateClientRequest(
    name: "Updated Client",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    scopes: ["YOUR_SCOPES"],
    allowedOrigins: ["YOUR_ALLOWED_ORIGINS"],
    redirectUris: ["YOUR_REDIRECT_URIS"]
)

try await OAuth20ClientManagementApi.updateClient(
    clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    updateClientRequest: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    ClientManagementApi,
    Configuration,
    UpdateClientRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        baseOptions: { headers: { Cookie: "x-signature=YOUR_X_SIGNATURE" } },
    });

    const api = new ClientManagementApi(config);

    const body: UpdateClientRequest = {
        name: "Updated Client",
        logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        scopes: new Set(["YOUR_SCOPES"]),
        allowed_origins: new Set(["YOUR_ALLOWED_ORIGINS"]),
        redirect_uris: new Set(["YOUR_REDIRECT_URIS"]),
    };

    await api.updateClient({
        clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
        updateClientRequest: body,
    });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Client successfully updated | - | - |
| **400** | Missing required fields, validation failed, or the client could not be updated because of concurrent modification | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **403** | Insufficient permissions to update client | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **404** | No client with this ID is visible to the caller, or the ID cannot be parsed as a client ID | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **415** | The Content-Type header is not application/json | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **429** | Too many requests - rate limit exceeded | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **500** | Internal server error occurred | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **405** | The HTTP method is not allowed for this path | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **406** | The Accept header does not allow application/json | [**ProblemDetail**](../../models/problem-detail.md) | - |

## Return type

null (empty response body)

## Authorization

[x-signature](../oauth-2-0.md#x-signature)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
