# updateIpRestrictionsSettings

> IpRestrictionsWrapper updateIpRestrictionsSettings(IpRestrictionsDto)

`PUT /api/2.0/settings/iprestrictions/settings`

Update IP restriction settings

Stores the enforcement flag of the IP restrictions of the current portal, together with the whole address list. It works exactly like `PUT api/2.0/settings/iprestrictions`. So to change only the flag, resend the addresses in force. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data, and you can repeat it with the same body. It deletes every stored entry that the body does not repeat. The new list applies to new requests immediately. An omitted `enable` is on for a list with addresses and off for an empty one. The call returns 400 if the body has no `ipRestrictions` or `enable` is `true` with an empty list. It also returns 400 if an entry is not a single IPv4 or IPv6 address. Ranges and CIDR blocks also return 400. The portal owner and the installation's own networks are never blocked. So a DocSpace admin who leaves out their own address locks themselves out. The answer echoes the request, so it has no entry IDs, and an omitted `enable` stays empty. To read the stored list, use `GET api/2.0/settings/iprestrictions`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **IpRestrictionsDto** | body | [**IpRestrictionsDto**](../../models/ip-restrictions-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/iprestrictions/settings" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "ipRestrictions": [
      {
        "ip": "192.0.2.1",
        "forAdmin": false
      }
    ]
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "ipRestrictions": [
    {
      "ip": "192.0.2.1",
      "forAdmin": false
    }
  ]
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/iprestrictions/settings", requestOptions)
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

var api = new IPRestrictionsApi(config);

var body = new IpRestrictionsDto(
    ipRestrictions: new List<IpRestrictionEntryDto> { new IpRestrictionEntryDto(ip: "192.0.2.1", forAdmin: false) });

var result = await api.UpdateIpRestrictionsSettingsAsync(ipRestrictionsDto: body);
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

	body := docspace_api_sdk.NewIpRestrictionsDto(
		[]docspace_api_sdk.IpRestrictionEntryDto{{Ip: *docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("192.0.2.1")), ForAdmin: docspace_api_sdk.PtrBool(false)}},
	)

	result, _, err := client.SettingsIPRestrictionsAPI.
		UpdateIpRestrictionsSettings(ctx).
		IpRestrictionsDto(*body).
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
from docspace_api_sdk.api.settings.ip_restrictions_api import IPRestrictionsApi
from docspace_api_sdk.models import IpRestrictionEntryDto, IpRestrictionsDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = IPRestrictionsApi(api_client)

    body = IpRestrictionsDto(
        ip_restrictions=[IpRestrictionEntryDto(ip="192.0.2.1", for_admin=False)],
    )

    result = api.update_ip_restrictions_settings(ip_restrictions_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.IPRestrictionsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        IPRestrictionsApi api = new IPRestrictionsApi(apiClient);

        IpRestrictionsDto body = new IpRestrictionsDto()
                .ipRestrictions(Arrays.asList(new IpRestrictionEntryDto().ip("192.0.2.1").forAdmin(false)));

        IpRestrictionsWrapper result = api.updateIpRestrictionsSettings(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.IPRestrictionsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.IpRestrictionEntryDto
import onlyoffice.docspace.api.sdk.models.IpRestrictionsDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(IPRestrictionsApi::class.java)

    val body = IpRestrictionsDto(
        ipRestrictions = listOf(IpRestrictionEntryDto(ip = "192.0.2.1", forAdmin = false))
    )

    val response = api.updateIpRestrictionsSettings(ipRestrictionsDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\IPRestrictionsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\IpRestrictionEntryDto;
use OpenAPI\Client\Model\IpRestrictionsDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new IPRestrictionsApi(null, $config);

$body = (new IpRestrictionsDto())
    ->setIpRestrictions([(new IpRestrictionEntryDto())->setIp("192.0.2.1")->setForAdmin(false)]);

$result = $api->updateIpRestrictionsSettings(ip_restrictions_dto: $body);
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

api = DocspaceApiSdk::Settings::IPRestrictionsApi.new

body = DocspaceApiSdk::IpRestrictionsDto.new(
  ip_restrictions: [DocspaceApiSdk::IpRestrictionEntryDto.new(ip: '192.0.2.1', for_admin: false)]
)

result = api.update_ip_restrictions_settings(ip_restrictions_dto: body)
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

let body = IpRestrictionsDto(
    ipRestrictions: [IpRestrictionEntryDto(ip: "192.0.2.1", forAdmin: false)]
)

let result = try await SettingsIPRestrictionsApi.updateIpRestrictionsSettings(
    ipRestrictionsDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    IPRestrictionsApi,
    IpRestrictionsDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new IPRestrictionsApi(config);

    const body: IpRestrictionsDto = {
        ipRestrictions: [{ ip: "192.0.2.1", forAdmin: false }],
    };

    const response = await api.updateIpRestrictionsSettings({ ipRestrictionsDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The stored enforcement flag and addresses echoed back exactly as sent, without the IDs of the stored entries | [**IpRestrictionsWrapper**](../../models/ip-restrictions-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `ipRestrictions`, an entry is not a single IPv4 or IPv6 address, or `enable` is `true` with an empty list | - | - |
| **403** | The caller has no portal-settings right | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**IpRestrictionsWrapper**](../../models/ip-restrictions-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
