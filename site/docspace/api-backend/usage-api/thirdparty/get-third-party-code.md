# getThirdPartyCode

> StringWrapper getThirdPartyCode(provider)

`GET /api/2.0/thirdparty/{provider}`

Get provider consent URL

Returns the OAuth 2.0 consent URL of an external provider as a string. The user opens it in a browser to give the portal access to their account. First, save the client ID, secret, and redirect URI of the provider with `POST api/2.0/settings/authservice`. Without them, the URL has no `client_id`, and the provider refuses it. Any signed-in user can call it. The call is read-only. The URL also asks for the scopes the portal needs, such as Drive with offline access for Google. Its `state` points to the `thirdparty/{provider}/code` page of the portal. There, the provider returns the code, or an error if the user declines. Only Google, Dropbox, DocuSign, Box, OneDrive, WordPress, and GitHub produce a URL. For any other provider, the call returns 200 with no URL. If the provider is not a valid value, the call returns 400. With `desktop=true` in the query, the call copies the query string into `state` for the callback. This call does not exchange the code. To connect a storage account, pass the code as `token` to `POST api/2.0/files/thirdparty`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **provider** | path | **LoginProvider** | The provider whose consent screen is wanted. Only Google, Dropbox, Docusign, Box, OneDrive, Wordpress and Github produce a URL; any other provider is answered with 200 and no URL rather than an error. The provider credentials have to be saved with `POST api/2.0/settings/authservice` first, or the URL comes back without a client identifier and the provider refuses it. | [required] [enum: `0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl "https://yourportal.onlyoffice.com/api/2.0/thirdparty/0" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const requestOptions = {
  method: "GET",
  headers: myHeaders,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/thirdparty/0", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.ThirdParty;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new ThirdPartyApi(config);

var result = await api.GetThirdPartyCodeAsync(provider: LoginProvider.Facebook);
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

	result, _, err := client.ThirdPartyAPI.GetThirdPartyCode(ctx, docspace_api_sdk.LOGINPROVIDER_Facebook).Execute()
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
from docspace_api_sdk.api.third_party.third_party_api import ThirdPartyApi
from docspace_api_sdk.models import LoginProvider

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ThirdPartyApi(api_client)

    result = api.get_third_party_code(provider=LoginProvider.Facebook)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.ThirdParty.ThirdPartyApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        ThirdPartyApi api = new ThirdPartyApi(apiClient);

        StringWrapper result = api.getThirdPartyCode(LoginProvider.Facebook);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.ThirdParty.ThirdPartyApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.LoginProvider

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(ThirdPartyApi::class.java)

    val response = api.getThirdPartyCode(provider = LoginProvider.Facebook)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\ThirdParty\ThirdPartyApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\LoginProvider;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ThirdPartyApi(null, $config);

$result = $api->getThirdPartyCode(provider: LoginProvider::FACEBOOK);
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

api = DocspaceApiSdk::ThirdParty::ThirdPartyApi.new

result = api.get_third_party_code(DocspaceApiSdk::LoginProvider::Facebook)
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let result = try await ThirdPartyApi.getThirdPartyCode(
    provider: LoginProvider.Facebook,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    LoginProvider,
    ThirdPartyApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ThirdPartyApi(config);

    const response = await api.getThirdPartyCode({ provider: LoginProvider.Facebook });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The consent URL of the provider, ready to be opened in a browser; empty when the requested provider is not one of the seven this operation supports | [**StringWrapper**](../models/string-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The `provider` in the path is not one of the login provider names or numbers | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**StringWrapper**](../models/string-wrapper.md)

## Authorization

[Basic](thirdparty.md#basic), [OAuth2](thirdparty.md#oauth2) (scopes: read, write), [ApiKeyBearer](thirdparty.md#apikeybearer), [asc_auth_key](thirdparty.md#asc_auth_key), [Bearer](thirdparty.md#bearer), [OpenId](thirdparty.md#openid)

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json
