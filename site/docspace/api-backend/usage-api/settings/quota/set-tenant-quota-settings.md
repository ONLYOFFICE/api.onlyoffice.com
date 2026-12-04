# setTenantQuotaSettings

> TenantQuotaSettingsWrapper setTenantQuotaSettings(TenantQuotaSettingsRequestDto)

`PUT /api/2.0/settings/tenantquotasettings`

Save the tenant quota settings

Sets or removes the storage quota of a portal on a Standalone installation. A `quota` of 0 or more turns the limit on with that size in bytes. A negative `quota` removes the limit. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. On SaaS, the call returns 402 if the plan lacks the statistics feature, and 415 otherwise. The call changes data. You can repeat it with the same body. It returns the saved quota settings of that portal, not its usage. If the body has no `tenantId`, the call returns 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **TenantQuotaSettingsRequestDto** | body | [**TenantQuotaSettingsRequestDto**](../../models/tenant-quota-settings-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/tenantquotasettings" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "tenantId": 1
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "tenantId": 1
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/tenantquotasettings", requestOptions)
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

var api = new QuotaApi(config);

var body = new TenantQuotaSettingsRequestDto(tenantId: 1);

var result = await api.SetTenantQuotaSettingsAsync(tenantQuotaSettingsRequestDto: body);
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

	body := docspace_api_sdk.NewTenantQuotaSettingsRequestDto(1)

	result, _, err := client.SettingsQuotaAPI.
		SetTenantQuotaSettings(ctx).
		TenantQuotaSettingsRequestDto(*body).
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
from docspace_api_sdk.api.settings.quota_api import QuotaApi
from docspace_api_sdk.models import TenantQuotaSettingsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = QuotaApi(api_client)

    body = TenantQuotaSettingsRequestDto(tenant_id=1)

    result = api.set_tenant_quota_settings(tenant_quota_settings_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.QuotaApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        QuotaApi api = new QuotaApi(apiClient);

        TenantQuotaSettingsRequestDto body = new TenantQuotaSettingsRequestDto().tenantId(1);

        TenantQuotaSettingsWrapper result = api.setTenantQuotaSettings(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.QuotaApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.TenantQuotaSettingsRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(QuotaApi::class.java)

    val body = TenantQuotaSettingsRequestDto(tenantId = 1)

    val response = api.setTenantQuotaSettings(tenantQuotaSettingsRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\QuotaApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\TenantQuotaSettingsRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new QuotaApi(null, $config);

$body = (new TenantQuotaSettingsRequestDto())->setTenantId(1);

$result = $api->setTenantQuotaSettings(tenant_quota_settings_request_dto: $body);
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

api = DocspaceApiSdk::Settings::QuotaApi.new

body = DocspaceApiSdk::TenantQuotaSettingsRequestDto.new(tenant_id: 1)

result = api.set_tenant_quota_settings(tenant_quota_settings_request_dto: body)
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

let body = TenantQuotaSettingsRequestDto(tenantId: 1)

let result = try await SettingsQuotaApi.setTenantQuotaSettings(
    tenantQuotaSettingsRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    SettingsQuotaApi,
    TenantQuotaSettingsRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new SettingsQuotaApi(config);

    const body: TenantQuotaSettingsRequestDto = { tenantId: 1 };

    const response = await api.setTenantQuotaSettings({
        tenantQuotaSettingsRequestDto: body,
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
| **200** | Saved tenant storage quota settings | [**TenantQuotaSettingsWrapper**](../../models/tenant-quota-settings-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `tenantId` | - | - |
| **402** | The portal's pricing plan does not include the statistics feature required for tenant quotas | - | - |
| **403** | The caller has no portal-settings right | - | - |
| **415** | The caller is not a DocSpace administrator, or the portal is not a Standalone installation | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**TenantQuotaSettingsWrapper**](../../models/tenant-quota-settings-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
