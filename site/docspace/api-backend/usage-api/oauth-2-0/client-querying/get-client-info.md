# getClientInfo

> ClientInfoResponse getClientInfo(clientId)

`GET /api/2.0/oauth2/clients/{clientId}/info`

Get client info

Retrieves the detailed information for a client with the ID specified in the request. It returns the consent-facing subset of the client - name, description, logo, the website, terms and policy URLs, authentication methods and scopes - and deliberately omits the secret, the redirect URIs and the allowed origins, which is what makes it safe to render on a consent screen. An administrator sees any client of the tenant, a plain user only the clients they created, and a guest none of them. A client the caller may not see is reported as 404, exactly like an unknown one.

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
curl "https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168/info" \
  -b "x-signature=YOUR_X_SIGNATURE"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Cookie", "x-signature=YOUR_X_SIGNATURE");

const requestOptions = {
  method: "GET",
  headers: myHeaders,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/oauth2/clients/6c7cf17b-1bd3-47d5-94c6-be2d3570e168/info", requestOptions)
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

var api = new ClientQueryingApi(config);

var result = await api.GetClientInfoAsync(clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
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
	cfg.AddDefaultHeader("Cookie", "x-signature=YOUR_X_SIGNATURE")

	client := docspace_api_sdk.NewAPIClient(cfg)
	ctx := context.Background()

	result, _, err := client.OAuth20ClientQueryingAPI.GetClientInfo(ctx, "6c7cf17b-1bd3-47d5-94c6-be2d3570e168").Execute()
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

with ApiClient(configuration, cookie="x-signature=YOUR_X_SIGNATURE") as api_client:
    api = ClientQueryingApi(api_client)

    result = api.get_client_info(client_id="6c7cf17b-1bd3-47d5-94c6-be2d3570e168")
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

        apiClient.addDefaultCookie("x-signature", "YOUR_X_SIGNATURE");

        ClientQueryingApi api = new ClientQueryingApi(apiClient);

        ClientInfoResponse result = api.getClientInfo("6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.ClientQueryingApi
import onlyoffice.docspace.api.sdk.auth.ApiKeyAuth
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")
        .addAuthorization("x-signature", ApiKeyAuth(location = "cookie", paramName = "x-signature", apiKey = "YOUR_X_SIGNATURE"))

    val api = apiClient.createService(ClientQueryingApi::class.java)

    val response = api.getClientInfo(clientId = "6c7cf17b-1bd3-47d5-94c6-be2d3570e168")
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use GuzzleHttp\Client;
use OpenAPI\Client\Api\OAuth20\ClientQueryingApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$client = new Client(["headers" => ["Cookie" => "x-signature=YOUR_X_SIGNATURE"]]);
$api = new ClientQueryingApi($client, $config);

$result = $api->getClientInfo(client_id: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168");
print_r($result);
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

api = DocspaceApiSdk::OAuth20::ClientQueryingApi.new

result = api.get_client_info('6c7cf17b-1bd3-47d5-94c6-be2d3570e168')
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Cookie": "x-signature=YOUR_X_SIGNATURE"]
)

let result = try await OAuth20ClientQueryingApi.getClientInfo(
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
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        baseOptions: { headers: { Cookie: "x-signature=YOUR_X_SIGNATURE" } },
    });

    const api = new ClientQueryingApi(config);

    const response = await api.getClientInfo({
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
| **200** | Successfully retrieved client info | [**ClientInfoResponse**](../../models/client-info-response.md) | - |
| **400** | The client ID is blank or contains only whitespace | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **403** | Insufficient permissions to view client information | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **404** | No client with this ID is visible to the caller, or the ID cannot be parsed as a client ID | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **429** | Too many requests - rate limit exceeded | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **500** | Internal server error occurred | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **405** | The HTTP method is not allowed for this path | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **406** | The Accept header does not allow application/json | [**ProblemDetail**](../../models/problem-detail.md) | - |

## Return type

[**ClientInfoResponse**](../../models/client-info-response.md)

## Authorization

[x-signature](../oauth-2-0.md#x-signature)

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json
