# authorizeOAuth

> authorizeOAuth(response\_type, client\_id, redirect\_uri, scope)

`GET /oauth2/authorize`

Start the authorization flow

Starts the OAuth2 authorization code flow for the client named by client_id. The caller has to present the portal signature cookie, and a request without a valid one is not refused with 401 or 403 but redirected to the portal login page, carrying the client ID so the flow can resume after signing in. When the user has not yet consented to the requested scopes the browser is redirected to the consent page; once the consent exists the browser is redirected to the client's redirect URI with the authorization code and, when one was sent, the original state. A caller that cannot follow redirects may send the X-Disable-Redirect header, and then the response is 200 with an empty body and the target URL in the X-Redirect-URI header. The code returned here is exchanged for tokens at the token endpoint.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **response\_type** | query | **String** | The OAuth 2.0 response type. Only code is supported: this server issues an authorization code, never a token, from this endpoint. | [required] [example: `code`] |
| **client\_id** | query | **String** | The identifier the client was given when it was registered. It selects both the client shown on the consent screen and the set of redirect URIs the request is checked against. | [required] [example: `6c7cf17b-1bd3-47d5-94c6-be2d3570e168`] |
| **redirect\_uri** | query | **String** | Where to send the user once authorization is complete. It has to be one of the redirect URIs registered for the client, otherwise the request is refused. | [required] [example: `https://example.com`] |
| **scope** | query | **String** | The permissions being asked for, as a space-separated list. Every scope has to be one the client is registered for, and the consent screen lists exactly these. | [required] [example: `files:read`] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl "https://yourportal.onlyoffice.com/oauth2/authorize?response_type=code&client_id=6c7cf17b-1bd3-47d5-94c6-be2d3570e168&redirect_uri=https://example.com&scope=files:read" \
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

fetch("https://yourportal.onlyoffice.com/oauth2/authorize?response_type=code&client_id=6c7cf17b-1bd3-47d5-94c6-be2d3570e168&redirect_uri=https://example.com&scope=files:read", requestOptions)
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

var api = new AuthorizationApi(config);

await api.AuthorizeOAuthAsync(
    responseType: "code",
    clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    redirectUri: "https://example.com",
    scope: "files:read");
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

	_, err := client.OAuth20AuthorizationAPI.
		AuthorizeOAuth(ctx).
		ResponseType("code").
		ClientId("6c7cf17b-1bd3-47d5-94c6-be2d3570e168").
		RedirectUri("https://example.com").
		Scope("files:read").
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
from docspace_api_sdk.api.o_auth20.authorization_api import AuthorizationApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
)

with ApiClient(configuration, cookie="x-signature=YOUR_X_SIGNATURE") as api_client:
    api = AuthorizationApi(api_client)

    api.authorize_o_auth(
        response_type="code",
        client_id="6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
        redirect_uri="https://example.com",
        scope="files:read",
    )
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.OAuth20.AuthorizationApi;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        apiClient.addDefaultCookie("x-signature", "YOUR_X_SIGNATURE");

        AuthorizationApi api = new AuthorizationApi(apiClient);

        api.authorizeOAuth(
                "code", // responseType
                "6c7cf17b-1bd3-47d5-94c6-be2d3570e168", // clientId
                "https://example.com", // redirectUri
                "files:read" // scope
        );
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.AuthorizationApi
import onlyoffice.docspace.api.sdk.auth.ApiKeyAuth
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")
        .addAuthorization("x-signature", ApiKeyAuth(location = "cookie", paramName = "x-signature", apiKey = "YOUR_X_SIGNATURE"))

    val api = apiClient.createService(AuthorizationApi::class.java)

    val response = api.authorizeOAuth(
        responseType = "code",
        clientId = "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
        redirectUri = "https://example.com",
        scope = "files:read"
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
use OpenAPI\Client\Api\OAuth20\AuthorizationApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$client = new Client(["headers" => ["Cookie" => "x-signature=YOUR_X_SIGNATURE"]]);
$api = new AuthorizationApi($client, $config);

$api->authorizeOAuth(
    response_type: "code",
    client_id: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    redirect_uri: "https://example.com",
    scope: "files:read"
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

api = DocspaceApiSdk::OAuth20::AuthorizationApi.new

api.authorize_o_auth(
  'code',
  '6c7cf17b-1bd3-47d5-94c6-be2d3570e168',
  'https://example.com',
  'files:read'
)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Cookie": "x-signature=YOUR_X_SIGNATURE"]
)

try await OAuth20AuthorizationApi.authorizeOAuth(
    responseType: "code",
    clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
    redirectUri: "https://example.com",
    scope: "files:read",
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AuthorizationApi, Configuration } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        baseOptions: { headers: { Cookie: "x-signature=YOUR_X_SIGNATURE" } },
    });

    const api = new AuthorizationApi(config);

    await api.authorizeOAuth({
        responseType: "code",
        clientId: "6c7cf17b-1bd3-47d5-94c6-be2d3570e168",
        redirectUri: "https://example.com",
        scope: "files:read",
    });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **302** | Redirect to the login page, to the consent page, or back to the client's redirect URI with an authorization code | - | - |
| **200** | Returned instead of the redirect when the request carries the X-Disable-Redirect header: the target URL is sent in the X-Redirect-URI response header and the body is empty | - | - |
| **400** | Invalid request parameters | - | - |

## Return type

null (empty response body)

## Authorization

[x-signature](../oauth-2-0.md#x-signature)

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: Not defined
