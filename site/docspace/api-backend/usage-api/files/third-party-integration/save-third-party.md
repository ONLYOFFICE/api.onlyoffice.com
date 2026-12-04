# saveThirdParty

> ThirdPartyFolderWrapper saveThirdParty(ThirdPartyRequestDto)

`POST /api/2.0/files/thirdparty`

Connect a third-party account

Connects a third-party storage account as room storage, or re-authenticates the caller's account with `providerId`. It returns the root folder of the account. Third-party storage must be turned on with `PUT api/2.0/files/thirdparty`. Requires the right to create rooms. Other callers get 403. The call changes data. It checks the credentials at the service before it saves anything. Without `providerId`, each call adds a new account, so do not repeat it. You can repeat a re-authentication with the same body if it has no `token`. A `token` is a one-time code of Google Drive, Box, Dropbox, or OneDrive. So the service rejects a repeat with the same `token`. A re-authenticated room account keeps its server address. The call returns 400 if `customerTitle` or `providerKey` is missing, or `providerKey` names no known service. For a new account, it also returns 400 if a needed `token`, `password`, or `url` is missing. The call returns 403 if third-party storage is turned off or the service rejects the credentials. It also returns 403 if `providerId` names the account of another user. For a new account, a title that is empty after the call removes invalid characters also returns 403. If no account has the `providerId`, the call returns 404. To create a room on the account, use `POST api/2.0/files/rooms/thirdparty/{id}`. To connect backup storage, use `POST api/2.0/files/thirdparty/backup`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **ThirdPartyRequestDto** | body | [**ThirdPartyRequestDto**](../../models/third-party-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/thirdparty" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "customerTitle": "Nextcloud storage",
    "providerKey": "Nextcloud"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "customerTitle": "Nextcloud storage",
  "providerKey": "Nextcloud"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/thirdparty", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Files;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new ThirdPartyIntegrationApi(config);

var body = new ThirdPartyRequestDto(customerTitle: "Nextcloud storage", providerKey: "Nextcloud");

var result = await api.SaveThirdPartyAsync(thirdPartyRequestDto: body);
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

	body := docspace_api_sdk.NewThirdPartyRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Nextcloud storage")),
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Nextcloud")),
	)

	result, _, err := client.FilesThirdPartyIntegrationAPI.
		SaveThirdParty(ctx).
		ThirdPartyRequestDto(*body).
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
from docspace_api_sdk.api.files.third_party_integration_api import ThirdPartyIntegrationApi
from docspace_api_sdk.models import ThirdPartyRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ThirdPartyIntegrationApi(api_client)

    body = ThirdPartyRequestDto(customer_title="Nextcloud storage", provider_key="Nextcloud")

    result = api.save_third_party(third_party_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.ThirdPartyIntegrationApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        ThirdPartyIntegrationApi api = new ThirdPartyIntegrationApi(apiClient);

        ThirdPartyRequestDto body = new ThirdPartyRequestDto()
                .customerTitle("Nextcloud storage")
                .providerKey("Nextcloud");

        ThirdPartyFolderWrapper result = api.saveThirdParty(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.ThirdPartyIntegrationApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.ThirdPartyRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(ThirdPartyIntegrationApi::class.java)

    val body = ThirdPartyRequestDto(
        customerTitle = "Nextcloud storage",
        providerKey = "Nextcloud"
    )

    val response = api.saveThirdParty(thirdPartyRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Files\ThirdPartyIntegrationApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\ThirdPartyRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ThirdPartyIntegrationApi(null, $config);

$body = (new ThirdPartyRequestDto())
    ->setCustomerTitle("Nextcloud storage")
    ->setProviderKey("Nextcloud");

$result = $api->saveThirdParty(third_party_request_dto: $body);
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

api = DocspaceApiSdk::Files::ThirdPartyIntegrationApi.new

body = DocspaceApiSdk::ThirdPartyRequestDto.new(
  customer_title: 'Nextcloud storage',
  provider_key: 'Nextcloud'
)

result = api.save_third_party(third_party_request_dto: body)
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

let body = ThirdPartyRequestDto(
    customerTitle: "Nextcloud storage",
    providerKey: "Nextcloud"
)

let result = try await FilesThirdPartyIntegrationApi.saveThirdParty(
    thirdPartyRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    ThirdPartyIntegrationApi,
    ThirdPartyRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ThirdPartyIntegrationApi(config);

    const body: ThirdPartyRequestDto = {
        customerTitle: "Nextcloud storage",
        providerKey: "Nextcloud",
    };

    const response = await api.saveThirdParty({ thirdPartyRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The root folder of the connected account | [**ThirdPartyFolderWrapper**](../../models/third-party-folder-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `customerTitle` or `providerKey`, `providerId` is neither a number nor a numeric string, or, for a new account, `providerKey` names no known storage service, the `token` or `password` the service needs is missing, or `url` is missing or is not an HTTP address for a service that needs it | - | - |
| **403** | The caller cannot create rooms, the portal-wide third-party switch is off or no storage service is enabled, the title of a new account is empty once invalid characters are removed, the service rejects the credentials, or `providerId` names an account connected by another member | - | - |
| **404** | `providerId` names no third-party account on the portal | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**ThirdPartyFolderWrapper**](../../models/third-party-folder-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
