# moveSubscriptionToWallet

> BooleanWrapper moveSubscriptionToWallet(QuantityRequestDto)

`POST /api/2.0/portal/payment/subscription/movetowallet`

Move the subscription to the wallet

Ends the paid subscription of the portal and moves the portal to the wallet. First, the call adds the unused balance of the period to the wallet. If the wallet and the bonus balance fall short, it tops up the wallet from the payment method. Then it buys the requested admins as a wallet service and spends the bonus first. To read the credit beforehand, use `GET api/2.0/portal/payment/subscription/balance`. The payer is the user with the email of the billing customer. Only the payer can call it. Other callers get 403. The call spends money and cannot be undone. Do not repeat it. It returns `true` if it bought the admins. If the purchase fails, it returns `false` with 200. The portal then stays on the wallet with the moved money. To buy the admins after that, use `Add` in `PUT api/2.0/portal/payment/updatewallet`. With a delayed payment method, the wallet and the bonus must already cover the price. By default, the limit is 10 calls a minute per user. More calls return 429. The call returns 403 if the installation has no billing service or the customer has no payment method. It returns 404 if the portal has no billing customer or its paid plan has no subscription. The call returns 400 if `quantity` names a product other than `adminwallet` or `adminwalletyear`. These are the monthly and the yearly admins plans. A monthly subscription moves to `adminwallet` only, and a yearly one to `adminwalletyear` only. If the plan does not have the period of the subscription, the call returns 400. The call also returns 400 for zero admins or fewer than the portal already has. It also returns 400 if the paid plan is a wallet product. The call returns 402 if the plan is a trial or the balance cannot be moved. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. Two errors come after the subscription has ended. If the wallet and the bonus still fall short after the top-up, the call returns 402. If the wallet balance cannot be read, the call returns 404.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **QuantityRequestDto** | body | [**QuantityRequestDto**](../../models/quantity-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/portal/payment/subscription/movetowallet" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": {
      "admin": 1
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
    "admin": 1
  }
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/payment/subscription/movetowallet", requestOptions)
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

var body = new QuantityRequestDto(quantity: new Dictionary<string, int> { ["admin"] = 1 });

var result = await api.MoveSubscriptionToWalletAsync(quantityRequestDto: body);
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

	body := docspace_api_sdk.NewQuantityRequestDto(map[string]int32{"admin": 1})

	result, _, err := client.PortalPaymentAPI.
		MoveSubscriptionToWallet(ctx).
		QuantityRequestDto(*body).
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
from docspace_api_sdk.models import QuantityRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PaymentApi(api_client)

    body = QuantityRequestDto(quantity={"admin": 1})

    result = api.move_subscription_to_wallet(quantity_request_dto=body)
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

        QuantityRequestDto body = new QuantityRequestDto().putQuantityItem("admin", 1);

        BooleanWrapper result = api.moveSubscriptionToWallet(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.PaymentApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.QuantityRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PaymentApi::class.java)

    val body = QuantityRequestDto(quantity = mapOf("admin" to 1))

    val response = api.moveSubscriptionToWallet(quantityRequestDto = body)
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
use OpenAPI\Client\Model\QuantityRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PaymentApi(null, $config);

$body = (new QuantityRequestDto())->setQuantity(["admin" => 1]);

$result = $api->moveSubscriptionToWallet(quantity_request_dto: $body);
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

body = DocspaceApiSdk::QuantityRequestDto.new(quantity: { 'admin' => 1 })

result = api.move_subscription_to_wallet(quantity_request_dto: body)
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

let body = QuantityRequestDto(quantity: ["admin": 1])

let result = try await PortalPaymentApi.moveSubscriptionToWallet(
    quantityRequestDto: body,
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
    QuantityRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PaymentApi(config);

    const body: QuantityRequestDto = { quantity: { "admin": 1 } };

    const response = await api.moveSubscriptionToWallet({ quantityRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | `true` when the balance was moved to the wallet and the administrators were bought; `false` when the subscription has ended and the balance was moved, but the purchase of the administrators failed | [**BooleanWrapper**](../../models/boolean-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `quantity`, `quantity` does not hold exactly one product or names neither administrators wallet plan (`adminwallet`, `adminwalletyear`) or names the plan of the other period than the subscription has, the number asked for is not greater than zero or is below the administrators the portal already has, or the plan currently paid is a wallet product or has no product identifier | - | - |
| **402** | The plan of the portal is a trial, its tariff is restricted, the balance could not be moved, or the wallet and the bonus are still short of the price after the top-up | - | - |
| **403** | The caller is not the payer of this portal, the portal has no billing service configured, or the customer has no payment method set | - | - |
| **404** | This portal has no billing customer, its paid plan has no subscription, or after the move the wallet balance cannot be read | - | - |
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
