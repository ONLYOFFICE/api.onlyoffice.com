# exchangeToken

> exchangeToken_200_response exchangeToken(grant\_type, code, redirect\_uri, client\_id, client\_secret)

`POST /oauth2/token`

Exchange the authorization code

Exchanges an authorization code for an access token. The request is form-encoded and has to carry the grant type, the code, the same redirect URI that was used to obtain the code, and the client credentials: the client authenticates itself here rather than through the portal signature cookie the authorization endpoint uses. The response carries the access token, its type and its lifetime in seconds, plus a refresh token when the client is configured for the refresh token grant. Client authentication that fails is answered with 401, while a malformed, unknown or expired code is answered with 400. The code is single use, so replaying it fails.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **grant\_type** | form | **String** | Which exchange is being performed: authorization_code to redeem a code, refresh_token to renew an access token. | [optional] |
| **code** | form | **String** | The authorization code returned by the authorization endpoint. It may be redeemed once. | [optional] |
| **redirect\_uri** | form | **String** | The same redirect URI that was used to obtain the code. The exchange fails when it differs. | [optional] |
| **client\_id** | form | **String** | The identifier of the client redeeming the code. | [optional] |
| **client\_secret** | form | **String** | The secret of the client redeeming the code. It is omitted by a public client, which proves itself with a PKCE code verifier instead. | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/oauth2/token"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const requestOptions = {
  method: "POST",
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/oauth2/token", requestOptions)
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

var api = new AuthorizationApi(config);

var result = await api.ExchangeTokenAsync();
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

	result, _, err := client.OAuth20AuthorizationAPI.ExchangeToken(ctx).Execute()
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
from docspace_api_sdk.api.o_auth20.authorization_api import AuthorizationApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
)

with ApiClient(configuration) as api_client:
    api = AuthorizationApi(api_client)

    result = api.exchange_token()
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.OAuth20.AuthorizationApi;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        AuthorizationApi api = new AuthorizationApi(apiClient);

        ExchangeToken200Response result = api.exchangeToken(
                null, // grantType
                null, // code
                null, // redirectUri
                null, // clientId
                null // clientSecret
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.AuthorizationApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")

    val api = apiClient.createService(AuthorizationApi::class.java)

    val response = api.exchangeToken()
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\OAuth20\AuthorizationApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$api = new AuthorizationApi(null, $config);

$result = $api->exchangeToken();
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

api = DocspaceApiSdk::OAuth20::AuthorizationApi.new

result = api.exchange_token
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(basePath: "https://yourportal.onlyoffice.com")

let result = try await OAuth20AuthorizationApi.exchangeToken(apiConfiguration: config)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AuthorizationApi, Configuration } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({ basePath: "https://yourportal.onlyoffice.com" });

    const api = new AuthorizationApi(config);

    const response = await api.exchangeToken();
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Successfully exchanged authorization code for access token | [**exchangeToken_200_response**](../../models/exchange-token-200-response.md) | - |
| **400** | Invalid request parameters | - | - |
| **401** | Client authentication failed: the client ID is unknown or the client secret does not match | - | - |

## Return type

[**exchangeToken_200_response**](../../models/exchange-token-200-response.md)

## Authorization

No authorization required

## HTTP request headers

- **Content-Type**: application/x-www-form-urlencoded
- **Accept**: application/json
