# switchToDevPack

> BooleanWrapper switchToDevPack(DocsCloudDevPackRequestDto)

`POST /api/2.0/settings/docscloud/switchtodevpack`

Switch Docs Connect to Docs Connect Dev Pack

Switches the paid Docs Connect subscription of the current portal to Docs Connect Dev Pack for `quantity` users. The call charges the price difference to the portal wallet and moves the license to the new product. To check the subscriptions and the tariff state first, use `GET api/2.0/portal/tariff`. To get the price, use `POST api/2.0/settings/docscloud/calculatedevpack` with the same `quantity`. Requires a DocSpace admin. Other callers get 403. The call spends money, and a repeated call returns 400. Concurrent calls run one after another, so the portal charges the wallet once. It returns `true` if the subscription is switched. It returns `false` if the billing service declines the switch. Then the portal charges nothing and stays on Docs Connect. It also returns `false` if the billing service does not answer, or the portal cannot read its answer. Then the switch may be done. So check `GET api/2.0/portal/tariff` with `refresh=true` before you call again. To change the number of users, or to return to Docs Connect at the next billing period, use `PUT api/2.0/portal/payment/updatewallet`. The call returns 400 if the body cannot be read. It also returns 400 without an active Docs Connect subscription. It also returns 400 if the portal already has Docs Connect Dev Pack, or `quantity` is below its minimum. It returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. It returns 403 if the billing service is not configured. It returns 404 for a portal without a billing customer, or an installation without these wallet products.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **DocsCloudDevPackRequestDto** | body | [**DocsCloudDevPackRequestDto**](../../models/docs-cloud-dev-pack-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/docscloud/switchtodevpack" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/docscloud/switchtodevpack", requestOptions)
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

var api = new DocsCloudApi(config);

var body = new DocsCloudDevPackRequestDto();

var result = await api.SwitchToDevPackAsync(docsCloudDevPackRequestDto: body);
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

	body := docspace_api_sdk.NewDocsCloudDevPackRequestDto()

	result, _, err := client.SettingsDocsCloudAPI.
		SwitchToDevPack(ctx).
		DocsCloudDevPackRequestDto(*body).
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
from docspace_api_sdk.api.settings.docs_cloud_api import DocsCloudApi
from docspace_api_sdk.models import DocsCloudDevPackRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = DocsCloudApi(api_client)

    body = DocsCloudDevPackRequestDto()

    result = api.switch_to_dev_pack(docs_cloud_dev_pack_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.DocsCloudApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        DocsCloudApi api = new DocsCloudApi(apiClient);

        DocsCloudDevPackRequestDto body = new DocsCloudDevPackRequestDto();

        BooleanWrapper result = api.switchToDevPack(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.DocsCloudApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.DocsCloudDevPackRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(DocsCloudApi::class.java)

    val body = DocsCloudDevPackRequestDto()

    val response = api.switchToDevPack(docsCloudDevPackRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\DocsCloudApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\DocsCloudDevPackRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new DocsCloudApi(null, $config);

$body = new DocsCloudDevPackRequestDto();

$result = $api->switchToDevPack(docs_cloud_dev_pack_request_dto: $body);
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

api = DocspaceApiSdk::Settings::DocsCloudApi.new

body = DocspaceApiSdk::DocsCloudDevPackRequestDto.new

result = api.switch_to_dev_pack(docs_cloud_dev_pack_request_dto: body)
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

let body = DocsCloudDevPackRequestDto()

let result = try await SettingsDocsCloudApi.switchToDevPack(
    docsCloudDevPackRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    DocsCloudApi,
    DocsCloudDevPackRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new DocsCloudApi(config);

    const body: DocsCloudDevPackRequestDto = {};

    const response = await api.switchToDevPack({ docsCloudDevPackRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Boolean value: true if the subscription is switched to Docs Connect Dev Pack, false if the billing service declines it | [**BooleanWrapper**](../../models/boolean-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read, the quantity is below the allowed minimum, the portal has no active Docs Connect subscription, or it already has a Docs Connect Dev Pack subscription | - | - |
| **402** | The portal tariff is restricted, so the subscription cannot be switched | - | - |
| **403** | The caller is not a DocSpace administrator, or the billing service is not configured | - | - |
| **404** | The portal is not registered as a billing customer, or the Docs Connect and Docs Connect Dev Pack wallet products are not configured on this installation | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**BooleanWrapper**](../../models/boolean-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
