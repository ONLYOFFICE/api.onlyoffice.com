# setProductAdministrator

> ProductAdministratorWrapper setProductAdministrator(SecurityRequestDto)

`PUT /api/2.0/settings/security/administrator`

Set product administrator

Adds a portal member to the administrators of one module, or removes the member, by the `administrator` flag. The all-zero `productId` means the DocSpace admin role for the whole portal. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. Only the portal owner can grant the DocSpace admin role or take any role away from a DocSpace admin. Other callers get 403 for these changes. On a free cloud plan, the call returns 402. Promoting a guest or a user takes a paid seat. If no paid seat is left, the call returns 402. It also returns 402 for a promotion that takes a paid seat if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. Removing the DocSpace admin role also removes the member from every product group. The call changes data immediately, and you can repeat it with the same body. It never creates a user, so invite the member first. If the body cannot be read or has no `productId` or `userId`, the call returns 400. The call returns the identifiers and the flag as sent. To check membership, use `GET api/2.0/settings/security/administrator`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **SecurityRequestDto** | body | [**SecurityRequestDto**](../../models/security-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/security/administrator" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "00000000-0000-0000-0000-000000000000",
    "userId": "00000000-0000-0000-0000-000000000000"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "productId": "00000000-0000-0000-0000-000000000000",
  "userId": "00000000-0000-0000-0000-000000000000"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/security/administrator", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Settings;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new SecurityApi(config);

var body = new SecurityRequestDto(
    productId: Guid.Parse("00000000-0000-0000-0000-000000000000"),
    userId: Guid.Parse("00000000-0000-0000-0000-000000000000"));

var result = await api.SetProductAdministratorAsync(securityRequestDto: body);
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

	body := docspace_api_sdk.NewSecurityRequestDto(
		"00000000-0000-0000-0000-000000000000",
		"00000000-0000-0000-0000-000000000000",
	)

	result, _, err := client.SettingsSecurityAPI.
		SetProductAdministrator(ctx).
		SecurityRequestDto(*body).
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
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.settings.security_api import SecurityApi
from docspace_api_sdk.models import SecurityRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = SecurityApi(api_client)

    body = SecurityRequestDto(
        product_id=UUID("00000000-0000-0000-0000-000000000000"),
        user_id=UUID("00000000-0000-0000-0000-000000000000"),
    )

    result = api.set_product_administrator(security_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.SecurityApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        SecurityApi api = new SecurityApi(apiClient);

        SecurityRequestDto body = new SecurityRequestDto()
                .productId(UUID.fromString("00000000-0000-0000-0000-000000000000"))
                .userId(UUID.fromString("00000000-0000-0000-0000-000000000000"));

        ProductAdministratorWrapper result = api.setProductAdministrator(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.SecurityApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SecurityRequestDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(SecurityApi::class.java)

    val body = SecurityRequestDto(
        productId = UUID.fromString("00000000-0000-0000-0000-000000000000"),
        userId = UUID.fromString("00000000-0000-0000-0000-000000000000")
    )

    val response = api.setProductAdministrator(securityRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\SecurityApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\SecurityRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new SecurityApi(null, $config);

$body = (new SecurityRequestDto())
    ->setProductId("00000000-0000-0000-0000-000000000000")
    ->setUserId("00000000-0000-0000-0000-000000000000");

$result = $api->setProductAdministrator(security_request_dto: $body);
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

api = DocspaceApiSdk::Settings::SecurityApi.new

body = DocspaceApiSdk::SecurityRequestDto.new(
  product_id: '00000000-0000-0000-0000-000000000000',
  user_id: '00000000-0000-0000-0000-000000000000'
)

result = api.set_product_administrator(security_request_dto: body)
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import Foundation
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = SecurityRequestDto(
    productId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!,
    userId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!
)

let result = try await SettingsSecurityApi.setProductAdministrator(
    securityRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    SecurityApi,
    SecurityRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new SecurityApi(config);

    const body: SecurityRequestDto = {
        productId: "00000000-0000-0000-0000-000000000000",
        userId: "00000000-0000-0000-0000-000000000000",
    };

    const response = await api.setProductAdministrator({ securityRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The module, the user and the administrator flag as they were stored | [**ProductAdministratorWrapper**](../../models/product-administrator-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `productId` or `userId` | - | - |
| **402** | The portal plan does not offer product administrators, no paid seat is left for the member being promoted, or the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows | - | - |
| **403** | The caller has no portal-settings right, or is not the portal owner and grants the portal-wide administrator role or takes a role away from a DocSpace administrator | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**ProductAdministratorWrapper**](../../models/product-administrator-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
