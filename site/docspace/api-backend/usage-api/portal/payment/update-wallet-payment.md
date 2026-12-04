# updateWalletPayment

> BooleanWrapper updateWalletPayment(WalletQuantityRequestDto)

`PUT /api/2.0/portal/payment/updatewallet`

Change a wallet service quantity

Buys units of a wallet service, or schedules the quantity of the service for the next period. The mode comes from `productQuantityType`. With `Add`, the call buys the units immediately and pays for them from the portal wallet. With `Set`, the call charges nothing and changes the quantity from the next period. With `Set`, an empty quantity cancels a change that was scheduled earlier. With a zero quantity, the portal does not renew the service at the next period. The call returns 400 for `Renew` and `Sub`. If the portal has no billing customer, the call returns 404. Requires a DocSpace admin. Other callers get 403. The call also returns 403 if the installation has no billing service. An `Add` call spends money. Do not repeat an `Add` call. Each call buys the units again. You can repeat a `Set` call with the same body. With `Add`, the call needs a wallet sub-account or a bonus in the accounting currency. A bonus counts only until it ends. Without either, the call returns 404. A wallet that was never topped up has no sub-account. If the bonus cannot be read, the call goes on. If the wallet balance cannot be read, the call returns 404. The wallet money and the bonus balance together must cover the price. The bonus is spent first. If the billing service declines the purchase, fails, or cannot be reached, the call returns 402. The call returns 402 for an add-on if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. A trial plan passes this check. The call returns 400 if the quantity is below the minimum of the service. By default, the minimum is 100 units for disk storage and 10 for Docs Connect Dev Pack. With `Add`, the minimum for admins is the number of admins the portal already has. With `Add`, the call checks the minimum only while the portal does not have the service yet. With `Add`, an empty or zero quantity also returns 400. The admins plan has two products, the monthly `adminwallet` and the yearly `adminwalletyear`. With `Add`, a request for one returns 400 while the portal has the other. A plan whose period has ended does not count. For this check, the call asks the billing service for the current plans. If the billing service answers that request with an error or cannot be reached, the call returns 402. The call buys nothing then. If another purchase of an admins plan is still running for the portal, the call returns 409. It buys nothing then, so you can repeat it. While Docs Connect is active, a request for Docs Connect Dev Pack returns 400. To move to Docs Connect Dev Pack, use `POST api/2.0/settings/docscloud/switchtodevpack`. While Docs Connect Dev Pack is active, `Set` with Docs Connect schedules the return to it. The return happens at the next period and needs a quantity above zero. In this case, `Add` with Docs Connect returns 400. With `Add`, the call returns `true`. With `Set`, it returns `true`, or `false` if the portal does not have the service or cannot save the change. By default, the limit is 10 calls a minute per user. More calls return 429. To get the price first, use `PUT api/2.0/portal/payment/calculatewallet`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **WalletQuantityRequestDto** | body | [**WalletQuantityRequestDto**](../../models/wallet-quantity-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/portal/payment/updatewallet" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": {
      "storage": 100
    }
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "quantity": {
    "storage": 100
  }
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/payment/updatewallet", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Portal;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new PaymentApi(config);

var body = new WalletQuantityRequestDto(quantity: new Dictionary<string, int?> { ["storage"] = 100 });

var result = await api.UpdateWalletPaymentAsync(walletQuantityRequestDto: body);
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

	body := docspace_api_sdk.NewWalletQuantityRequestDto(map[string]*int32{"storage": docspace_api_sdk.PtrInt32(100)})

	result, _, err := client.PortalPaymentAPI.
		UpdateWalletPayment(ctx).
		WalletQuantityRequestDto(*body).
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
from docspace_api_sdk.api.portal.payment_api import PaymentApi
from docspace_api_sdk.models import WalletQuantityRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PaymentApi(api_client)

    body = WalletQuantityRequestDto(quantity={"storage": 100})

    result = api.update_wallet_payment(wallet_quantity_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Portal.PaymentApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        PaymentApi api = new PaymentApi(apiClient);

        WalletQuantityRequestDto body = new WalletQuantityRequestDto()
                .putQuantityItem("storage", 100);

        BooleanWrapper result = api.updateWalletPayment(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.PaymentApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.WalletQuantityRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PaymentApi::class.java)

    val body = WalletQuantityRequestDto(quantity = mapOf("storage" to 100))

    val response = api.updateWalletPayment(walletQuantityRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Portal\PaymentApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\WalletQuantityRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PaymentApi(null, $config);

$body = (new WalletQuantityRequestDto())
    ->setQuantity(["storage" => 100]);

$result = $api->updateWalletPayment(wallet_quantity_request_dto: $body);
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

api = DocspaceApiSdk::Portal::PaymentApi.new

body = DocspaceApiSdk::WalletQuantityRequestDto.new(quantity: { 'storage' => 100 })

result = api.update_wallet_payment(wallet_quantity_request_dto: body)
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

let body = WalletQuantityRequestDto(quantity: ["storage": 100])

let result = try await PortalPaymentApi.updateWalletPayment(
    walletQuantityRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    PaymentApi,
    WalletQuantityRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PaymentApi(config);

    const body: WalletQuantityRequestDto = { quantity: { "storage": 100 } };

    const response = await api.updateWalletPayment({ walletQuantityRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | `true` when the units were bought or the change was scheduled; `false` only in the `Set` form, when the portal does not have the service or the change could not be saved | [**BooleanWrapper**](../../models/boolean-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `quantity`, `quantity` does not hold exactly one product, the quantity type is not `Set` or `Add`, the product is not a wallet service, the quantity is below the minimum for it or is empty or zero where a purchase needs one, that service is already set, or in the `Add` form the portal has the other administrators plan and its period has not ended | - | - |
| **402** | The tariff of the portal is restricted and the requested service is an add-on to it, or in the `Add` form the billing service declines the purchase, answers with an error or cannot be reached, also when it is asked for the current plans before an administrators plan is bought | - | - |
| **403** | The caller is not a DocSpace administrator, or the portal has no billing service configured | - | - |
| **404** | This portal has no billing customer, or in the `Add` form the wallet balance cannot be read or the portal is known to have neither a wallet sub-account nor a bonus that has not ended in the accounting currency | - | - |
| **409** | In the `Add` form, another purchase of an administrators plan is still running for this portal; nothing was bought | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**BooleanWrapper**](../../models/boolean-wrapper.md)

## Authorization

[Basic](../portal.md#basic), [OAuth2](../portal.md#oauth2) (scopes: read, write), [ApiKeyBearer](../portal.md#apikeybearer), [asc_auth_key](../portal.md#asc_auth_key), [Bearer](../portal.md#bearer), [OpenId](../portal.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
