# createClient

> ClientResponse createClient(CreateClientRequest)

`POST /api/2.0/oauth2/clients`

Create a new OAuth2 client

Registers a new OAuth2 client in the caller's tenant and returns it. The body must carry a name, a description, a logo and at least one redirect URI, allowed origin and scope, and every scope named must already exist in the tenant's scope catalogue. Administrators and users may both register clients; the caller is recorded as the creator, which is what later restricts a plain user to the clients they created. The response is the stored client with its generated client ID and secret, and it is the first place either value can be read. Some deployments cap how many clients one tenant may hold, and reaching that cap is reported as 400 together with the validation failures.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **CreateClientRequest** | body | [**CreateClientRequest**](../../models/create-client-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/oauth2/clients" \
  -b "x-signature=YOUR_X_SIGNATURE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Example Client",
    "logo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "scopes": [
      "YOUR_SCOPES"
    ],
    "website_url": "http://example.com",
    "terms_url": "http://example.com/terms",
    "policy_url": "http://example.com/policy",
    "redirect_uris": [
      "YOUR_REDIRECT_URIS"
    ],
    "allowed_origins": [
      "YOUR_ALLOWED_ORIGINS"
    ],
    "logout_redirect_uri": "http://example.com/logout"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Cookie", "x-signature=YOUR_X_SIGNATURE");

const raw = JSON.stringify({
  "name": "Example Client",
  "logo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "scopes": [
    "YOUR_SCOPES"
  ],
  "website_url": "http://example.com",
  "terms_url": "http://example.com/terms",
  "policy_url": "http://example.com/policy",
  "redirect_uris": [
    "YOUR_REDIRECT_URIS"
  ],
  "allowed_origins": [
    "YOUR_ALLOWED_ORIGINS"
  ],
  "logout_redirect_uri": "http://example.com/logout"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/oauth2/clients", requestOptions)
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

var body = new CreateClientRequest(
    name: "Example Client",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    scopes: new List<string> { "YOUR_SCOPES" },
    websiteUrl: "http://example.com",
    termsUrl: "http://example.com/terms",
    policyUrl: "http://example.com/policy",
    redirectUris: new List<string> { "YOUR_REDIRECT_URIS" },
    allowedOrigins: new List<string> { "YOUR_ALLOWED_ORIGINS" },
    logoutRedirectUri: "http://example.com/logout");

var result = await api.CreateClientAsync(createClientRequest: body);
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

	body := docspace_api_sdk.NewCreateClientRequest(
		"Example Client",
		"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
		[]string{"YOUR_SCOPES"},
		"http://example.com",
		"http://example.com/terms",
		"http://example.com/policy",
		[]string{"YOUR_REDIRECT_URIS"},
		[]string{"YOUR_ALLOWED_ORIGINS"},
		"http://example.com/logout",
	)

	result, _, err := client.OAuth20ClientManagementAPI.
		CreateClient(ctx).
		CreateClientRequest(*body).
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
from docspace_api_sdk.api.o_auth20.client_management_api import ClientManagementApi
from docspace_api_sdk.models import CreateClientRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
)

with ApiClient(configuration, cookie="x-signature=YOUR_X_SIGNATURE") as api_client:
    api = ClientManagementApi(api_client)

    body = CreateClientRequest(
        name="Example Client",
        logo="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        scopes=["YOUR_SCOPES"],
        website_url="http://example.com",
        terms_url="http://example.com/terms",
        policy_url="http://example.com/policy",
        redirect_uris=["YOUR_REDIRECT_URIS"],
        allowed_origins=["YOUR_ALLOWED_ORIGINS"],
        logout_redirect_uri="http://example.com/logout",
    )

    result = api.create_client(create_client_request=body)
    print(result)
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

        CreateClientRequest body = new CreateClientRequest()
                .name("Example Client")
                .logo("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==")
                .scopes(new LinkedHashSet<>(Arrays.asList("YOUR_SCOPES")))
                .websiteUrl("http://example.com")
                .termsUrl("http://example.com/terms")
                .policyUrl("http://example.com/policy")
                .redirectUris(new LinkedHashSet<>(Arrays.asList("YOUR_REDIRECT_URIS")))
                .allowedOrigins(new LinkedHashSet<>(Arrays.asList("YOUR_ALLOWED_ORIGINS")))
                .logoutRedirectUri("http://example.com/logout");

        ClientResponse result = api.createClient(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.ClientManagementApi
import onlyoffice.docspace.api.sdk.auth.ApiKeyAuth
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CreateClientRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")
        .addAuthorization("x-signature", ApiKeyAuth(location = "cookie", paramName = "x-signature", apiKey = "YOUR_X_SIGNATURE"))

    val api = apiClient.createService(ClientManagementApi::class.java)

    val body = CreateClientRequest(
        name = "Example Client",
        logo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        scopes = setOf("YOUR_SCOPES"),
        websiteUrl = "http://example.com",
        termsUrl = "http://example.com/terms",
        policyUrl = "http://example.com/policy",
        redirectUris = setOf("YOUR_REDIRECT_URIS"),
        allowedOrigins = setOf("YOUR_ALLOWED_ORIGINS"),
        logoutRedirectUri = "http://example.com/logout"
    )

    val response = api.createClient(createClientRequest = body)
    println(response.body())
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
use OpenAPI\Client\Model\CreateClientRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$client = new Client(["headers" => ["Cookie" => "x-signature=YOUR_X_SIGNATURE"]]);
$api = new ClientManagementApi($client, $config);

$body = (new CreateClientRequest())
    ->setName("Example Client")
    ->setLogo("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==")
    ->setScopes(["YOUR_SCOPES"])
    ->setWebsiteUrl("http://example.com")
    ->setTermsUrl("http://example.com/terms")
    ->setPolicyUrl("http://example.com/policy")
    ->setRedirectUris(["YOUR_REDIRECT_URIS"])
    ->setAllowedOrigins(["YOUR_ALLOWED_ORIGINS"])
    ->setLogoutRedirectUri("http://example.com/logout");

$result = $api->createClient(create_client_request: $body);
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

api = DocspaceApiSdk::OAuth20::ClientManagementApi.new

body = DocspaceApiSdk::CreateClientRequest.new(
  name: 'Example Client',
  logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  scopes: ['YOUR_SCOPES'],
  website_url: 'http://example.com',
  terms_url: 'http://example.com/terms',
  policy_url: 'http://example.com/policy',
  redirect_uris: ['YOUR_REDIRECT_URIS'],
  allowed_origins: ['YOUR_ALLOWED_ORIGINS'],
  logout_redirect_uri: 'http://example.com/logout'
)

result = api.create_client(body)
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

let body = CreateClientRequest(
    name: "Example Client",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    scopes: ["YOUR_SCOPES"],
    websiteUrl: "http://example.com",
    termsUrl: "http://example.com/terms",
    policyUrl: "http://example.com/policy",
    redirectUris: ["YOUR_REDIRECT_URIS"],
    allowedOrigins: ["YOUR_ALLOWED_ORIGINS"],
    logoutRedirectUri: "http://example.com/logout"
)

let result = try await OAuth20ClientManagementApi.createClient(
    createClientRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    ClientManagementApi,
    Configuration,
    CreateClientRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        baseOptions: { headers: { Cookie: "x-signature=YOUR_X_SIGNATURE" } },
    });

    const api = new ClientManagementApi(config);

    const body: CreateClientRequest = {
        name: "Example Client",
        logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        scopes: new Set(["YOUR_SCOPES"]),
        website_url: "http://example.com",
        terms_url: "http://example.com/terms",
        policy_url: "http://example.com/policy",
        redirect_uris: new Set(["YOUR_REDIRECT_URIS"]),
        allowed_origins: new Set(["YOUR_ALLOWED_ORIGINS"]),
        logout_redirect_uri: "http://example.com/logout",
    };

    const response = await api.createClient({ createClientRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **201** | Client successfully created | [**ClientResponse**](../../models/client-response.md) | - |
| **400** | Missing required fields, validation failed, an unknown scope was requested, or the client limit for this tenant has been reached | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **403** | Insufficient permissions to create client | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **415** | The Content-Type header is not application/json | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **429** | Too many requests - rate limit exceeded | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **500** | Internal server error occurred | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **405** | The HTTP method is not allowed for this path | [**ProblemDetail**](../../models/problem-detail.md) | - |
| **406** | The Accept header does not allow application/json | [**ProblemDetail**](../../models/problem-detail.md) | - |

## Return type

[**ClientResponse**](../../models/client-response.md)

## Authorization

[x-signature](../oauth-2-0.md#x-signature)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
