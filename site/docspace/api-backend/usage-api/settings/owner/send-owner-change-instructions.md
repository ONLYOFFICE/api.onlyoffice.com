# sendOwnerChangeInstructions

> OwnerChangeInstructionsWrapper sendOwnerChangeInstructions(OwnerIdSettingsRequestDto)

`POST /api/2.0/settings/owner`

Start the portal owner change

Starts moving the portal to another owner. The portal sends a confirmation letter to the portal owner's email address. Ownership moves only after `PUT api/2.0/settings/owner` with the link from this letter. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. A DocSpace admin who is not the portal owner gets 200 with `status` 0 and a refusal text. The call also returns `status` 0 for an unknown or inactive new owner. So read `status`, not the HTTP code. On success, `status` is 1. The `message` then shows the owner's address as an HTML `mailto:` link. Do not repeat the call. Each successful call sends a new letter with a new link. Earlier links keep working until ownership moves. A link works for seven days by default. The call returns 400 if `ownerId` is missing or the owner's email address is not confirmed. To check the address, read `activationStatus` from `GET api/2.0/people/@self`. It also returns 403 if the new owner is a guest. To change a user type instead, use `PUT api/2.0/people/type/{type}`.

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
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/owner" \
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
  method: "POST",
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

var result = await api.SendOwnerChangeInstructionsAsync(ownerIdSettingsRequestDto: body);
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

	body := docspace_api_sdk.NewOwnerIdSettingsRequestDto("00000000-0000-0000-0000-000000000001")

	result, _, err := client.SettingsOwnerAPI.
		SendOwnerChangeInstructions(ctx).
		OwnerIdSettingsRequestDto(*body).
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
from docspace_api_sdk.api.settings.owner_api import OwnerApi
from docspace_api_sdk.models import OwnerIdSettingsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = OwnerApi(api_client)

    body = OwnerIdSettingsRequestDto(owner_id=UUID("00000000-0000-0000-0000-000000000001"))

    result = api.send_owner_change_instructions(owner_id_settings_request_dto=body)
    print(result)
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

        OwnerChangeInstructionsWrapper result = api.sendOwnerChangeInstructions(body);
        System.out.println(result);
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

    val response = api.sendOwnerChangeInstructions(ownerIdSettingsRequestDto = body)
    println(response.body())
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

$result = $api->sendOwnerChangeInstructions(owner_id_settings_request_dto: $body);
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

api = DocspaceApiSdk::Settings::OwnerApi.new

body = DocspaceApiSdk::OwnerIdSettingsRequestDto.new(owner_id: '00000000-0000-0000-0000-000000000001')

result = api.send_owner_change_instructions(owner_id_settings_request_dto: body)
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

let body = OwnerIdSettingsRequestDto(
    ownerId: UUID(uuidString: "00000000-0000-0000-0000-000000000001")!
)

let result = try await SettingsOwnerApi.sendOwnerChangeInstructions(
    ownerIdSettingsRequestDto: body,
    apiConfiguration: config
)
print(result)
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

    const response = await api.sendOwnerChangeInstructions({
        ownerIdSettingsRequestDto: body,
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
| **200** | The outcome of the request: `status` 1 with the address the instructions were sent to, or `status` 0 with a localized refusal when the transfer cannot be started | [**OwnerChangeInstructionsWrapper**](../../models/owner-change-instructions-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `ownerId`, or the portal owner's own email address has not been confirmed yet, so no instructions can be sent | - | - |
| **403** | The caller does not hold the portal-settings right of a DocSpace administrator, or the user named as the new owner is a guest | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**OwnerChangeInstructionsWrapper**](../../models/owner-change-instructions-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
