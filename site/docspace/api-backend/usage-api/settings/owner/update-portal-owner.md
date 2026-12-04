# updatePortalOwner

> updatePortalOwner(OwnerIdSettingsRequestDto)

`PUT /api/2.0/settings/owner`

Confirm the portal owner change

Completes the portal owner change that `POST api/2.0/settings/owner` started. The user in `ownerId` becomes the portal owner. Sign the request with the confirmation link from that letter, not with a session. A signed-in caller without this link gets 403, even the portal owner. A caller with neither a session nor this link gets 401. Pass the link's `type`, `key`, `uid`, and `encemail` parameters in the `confirm` header. An invalid or expired link returns 401. A link expires after seven days by default. It also becomes invalid when its address no longer belongs to the portal owner. A deleted or disabled `uid` account has the same effect. To check that the link still works, use `POST api/2.0/authentication/confirm`. The call changes data, and a repeated call with the same link returns 401. If the new owner is not a DocSpace admin yet, the call makes them one first. The previous owner keeps their account and role but loses the owner's rights. The call returns no body. To read the new `ownerId`, use `GET api/2.0/settings` as a signed-in user. After this call, a new transfer needs the new owner. The new owner must be an active account of the portal, not a guest. If promoting the new owner needs a paid seat that the portal lacks, the call returns 402. It also returns 402 in that case if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. Then ownership does not move. Without `ownerId`, the call returns 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **OwnerIdSettingsRequestDto** | body | [**OwnerIdSettingsRequestDto**](../../models/owner-id-settings-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/owner" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "ownerId": "00000000-0000-0000-0000-000000000001"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "ownerId": "00000000-0000-0000-0000-000000000001"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/owner", requestOptions)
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

var api = new OwnerApi(config);

var body = new OwnerIdSettingsRequestDto(ownerId: Guid.Parse("00000000-0000-0000-0000-000000000001"));

await api.UpdatePortalOwnerAsync(ownerIdSettingsRequestDto: body);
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

	client := docspace_api_sdk.NewAPIClient(cfg)
	ctx := context.WithValue(context.Background(), docspace_api_sdk.ContextAccessToken, "YOUR_API_KEY")

	body := docspace_api_sdk.NewOwnerIdSettingsRequestDto("00000000-0000-0000-0000-000000000001")

	_, err := client.SettingsOwnerAPI.
		UpdatePortalOwner(ctx).
		OwnerIdSettingsRequestDto(*body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.settings.owner_api import OwnerApi
from docspace_api_sdk.models import OwnerIdSettingsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = OwnerApi(api_client)

    body = OwnerIdSettingsRequestDto(owner_id=UUID("00000000-0000-0000-0000-000000000001"))

    api.update_portal_owner(owner_id_settings_request_dto=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.OwnerApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        OwnerApi api = new OwnerApi(apiClient);

        OwnerIdSettingsRequestDto body = new OwnerIdSettingsRequestDto()
                .ownerId(UUID.fromString("00000000-0000-0000-0000-000000000001"));

        api.updatePortalOwner(body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.OwnerApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.OwnerIdSettingsRequestDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(OwnerApi::class.java)

    val body = OwnerIdSettingsRequestDto(
        ownerId = UUID.fromString("00000000-0000-0000-0000-000000000001")
    )

    val response = api.updatePortalOwner(ownerIdSettingsRequestDto = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\OwnerApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\OwnerIdSettingsRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new OwnerApi(null, $config);

$body = (new OwnerIdSettingsRequestDto())
    ->setOwnerId("00000000-0000-0000-0000-000000000001");

$api->updatePortalOwner(owner_id_settings_request_dto: $body);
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

api = DocspaceApiSdk::Settings::OwnerApi.new

body = DocspaceApiSdk::OwnerIdSettingsRequestDto.new(owner_id: '00000000-0000-0000-0000-000000000001')

api.update_portal_owner(owner_id_settings_request_dto: body)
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

let body = OwnerIdSettingsRequestDto(
    ownerId: UUID(uuidString: "00000000-0000-0000-0000-000000000001")!
)

try await SettingsOwnerApi.updatePortalOwner(
    ownerIdSettingsRequestDto: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    OwnerApi,
    OwnerIdSettingsRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new OwnerApi(config);

    const body: OwnerIdSettingsRequestDto = {
        ownerId: "00000000-0000-0000-0000-000000000001",
    };

    await api.updatePortalOwner({ ownerIdSettingsRequestDto: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The portal owner has been changed to the user named in the request | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `ownerId` | - | - |
| **401** | The caller is not signed in and sent no owner change link, or the link is invalid or expired, its address no longer belongs to the portal owner, or its `uid` account is deleted or disabled | - | - |
| **402** | The user named as the new owner is a regular user, and promoting them to DocSpace administrator needs a paid seat the portal has run out of, or the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows | - | - |
| **403** | The caller is signed in but sent no owner change link, whatever their role, or sent a valid confirmation link of another type | - | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
