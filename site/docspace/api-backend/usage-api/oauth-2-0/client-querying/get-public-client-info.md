# getPublicClientInfo

> ClientInfoResponse getPublicClientInfo(clientId)

`GET /api/2.0/oauth2/clients/{clientId}/public/info`

Get public client info

Returns the same consent-facing client information as the signed read, but without requiring a portal signature. It is meant for a login or consent page that has to render the client before the user is known, so it resolves the client by ID alone: there is no authentication, no tenant scoping and no creator check, and any caller who knows a client ID can read that client's public details. It still exposes no secret, no redirect URIs and no allowed origins. Being unauthenticated it is rate-limited on a separate, tighter budget than the signed endpoints. An unknown client ID, and an identifier that is not a client ID at all, are both reported as 404.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **clientId** | path | **String** | ID of the client to retrieve | [required] [example: `6c7cf17b-1bd3-47d5-94c6-be2d3570e168`] [minLength: 1] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl "https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168/public/info"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const requestOptions = {
  method: "GET",
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168/public/info", requestOptions)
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
    BasePath = "https://yourportal.onlyoffice.com"
};

var api = new ClientQueryingApi(config);

var result = await api.GetPublicClientInfoAsync(clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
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
	ctx := context.Background()

	result, _, err := client.OAuth20ClientQueryingAPI.GetPublicClientInfo(ctx, "6c7cf17b-1bd3-47d5-94c6-be2d3570e168").Execute()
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
from docspace_api_sdk.api.o_auth20.client_querying_api import ClientQueryingApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
)

with ApiClient(configuration) as api_client:
    api = ClientQueryingApi(api_client)

    result = api.get_public_client_info(client_id="6c7cf17b-1bd3-47d5-94c6-be2d3570e168")
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.OAuth20.ClientQueryingApi;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        ClientQueryingApi api = new ClientQueryingApi(apiClient);

        ClientInfoResponse result = api.getPublicClientInfo("6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.ClientQueryingApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")

    val api = apiClient.createService(ClientQueryingApi::class.java)

    val response = api.getPublicClientInfo(clientId = "6c7cf17b-1bd3-47d5-94c6-be2d3570e168")
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\OAuth20\ClientQueryingApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$api = new ClientQueryingApi(null, $config);

$result = $api->getPublicClientInfo(client_id: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
print_r($result);
```

</TabItem>
<TabItem value="ruby" label="Ruby">

```ruby
require 'docspace-api-sdk'

DocspaceApiSdk.configure do |config|
  config.scheme = 'https'
  config.host = 'yourportal.onlyoffice.com'
end

api = DocspaceApiSdk::OAuth20::ClientQueryingApi.new

result = api.get_public_client_info('6c7cf17b-1bd3-47d5-94c6-be2d3570e168')
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(basePath: "https://yourportal.onlyoffice.com")

let result = try await OAuth20ClientQueryingApi.getPublicClientInfo(
    clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { ClientQueryingApi, Configuration } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({ basePath: "https://yourportal.onlyoffice.com" });

    const api = new ClientQueryingApi(config);

    const response = await api.getPublicClientInfo({
        clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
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
| **200** | Successfully retrieved client public info | [**ClientInfoResponse**](../../models/client-info-response.md) | - |
| **400** | The client ID is blank or contains only whitespace | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **404** | No client with this ID exists, or the ID cannot be parsed as a client ID | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **429** | Too many requests - rate limit exceeded | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **500** | Internal server error occurred | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **405** | The HTTP method is not allowed for this path | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **406** | The Accept header does not allow application/json | [**ProblemDetail**](../../models/problem-detail.md) | - |

## Return type

[**ClientInfoResponse**](../../models/client-info-response.md)

## Authorization

No authorization required

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json
