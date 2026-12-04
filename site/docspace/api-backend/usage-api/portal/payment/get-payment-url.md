# getPaymentUrl

> StringWrapper getPaymentUrl(PaymentUrlRequestDto)

`PUT /api/2.0/portal/payment/url`

Get the payment page URL

Starts the purchase of a monthly paid plan for the portal and returns the URL of the hosted checkout page. Nothing is bought until the buyer completes that page. The plan becomes active after the payment provider confirms the payment. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the installation has no billing service. The call itself is read-only, so you can repeat it. If the portal already has a paid plan, the call returns an empty result. If the billing service fails, the call also returns an empty result. Repeated calls then return it for up to 10 minutes. To change a paid plan, use `PUT api/2.0/portal/payment/update`. The URL carries the email of the caller and the language of the request. It also carries a currency that the call picks from the IP address of the caller. The page redirects to `successUrl` or `backUrl` when the buyer finishes or cancels. Take a monthly plan for `quantity` from `GET api/2.0/portal/payment/quotas`. The call returns 400 if `quantity` holds more than one product or a quantity of zero or less. It also returns 400 for a yearly plan or a wallet service. To buy wallet services, use `PUT api/2.0/portal/payment/updatewallet`. The call returns 402 if the portal already exceeds a limit of the requested plan. These limits cover admins, users, rooms, AI agents, and storage.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **PaymentUrlRequestDto** | body | [**PaymentUrlRequestDto**](../../models/payment-url-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/portal/payment/url" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "backUrl": "https://example.com/payment/back",
    "successUrl": "https://example.com/payment/success",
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
  "backUrl": "https://example.com/payment/back",
  "successUrl": "https://example.com/payment/success",
  "quantity": {
    "admin": 1
  }
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/payment/url", requestOptions)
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

var body = new PaymentUrlRequestDto(
    backUrl: "https://example.com/payment/back",
    successUrl: "https://example.com/payment/success",
    quantity: new Dictionary<string, int> { ["admin"] = 1 });

var result = await api.GetPaymentUrlAsync(paymentUrlRequestDto: body);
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

	body := docspace_api_sdk.NewPaymentUrlRequestDto(
		"https://example.com/payment/back",
		"https://example.com/payment/success",
		map[string]int32{"admin": 1},
	)

	result, _, err := client.PortalPaymentAPI.
		GetPaymentUrl(ctx).
		PaymentUrlRequestDto(*body).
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
from docspace_api_sdk.models import PaymentUrlRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PaymentApi(api_client)

    body = PaymentUrlRequestDto(
        back_url="https://example.com/payment/back",
        success_url="https://example.com/payment/success",
        quantity={"admin": 1},
    )

    result = api.get_payment_url(payment_url_request_dto=body)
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

import java.net.URI;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        PaymentApi api = new PaymentApi(apiClient);

        PaymentUrlRequestDto body = new PaymentUrlRequestDto()
                .backUrl(URI.create("https://example.com/payment/back"))
                .successUrl(URI.create("https://example.com/payment/success"))
                .putQuantityItem("admin", 1);

        StringWrapper result = api.getPaymentUrl(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.PaymentApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.PaymentUrlRequestDto

import java.net.URI
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PaymentApi::class.java)

    val body = PaymentUrlRequestDto(
        backUrl = URI.create("https://example.com/payment/back"),
        successUrl = URI.create("https://example.com/payment/success"),
        quantity = mapOf("admin" to 1)
    )

    val response = api.getPaymentUrl(paymentUrlRequestDto = body)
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
use OpenAPI\Client\Model\PaymentUrlRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PaymentApi(null, $config);

$body = (new PaymentUrlRequestDto())
    ->setBackUrl("https://example.com/payment/back")
    ->setSuccessUrl("https://example.com/payment/success")
    ->setQuantity(["admin" => 1]);

$result = $api->getPaymentUrl(payment_url_request_dto: $body);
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

body = DocspaceApiSdk::PaymentUrlRequestDto.new(
  back_url: 'https://example.com/payment/back',
  success_url: 'https://example.com/payment/success',
  quantity: { 'admin' => 1 }
)

result = api.get_payment_url(payment_url_request_dto: body)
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

let body = PaymentUrlRequestDto(
    backUrl: "https://example.com/payment/back",
    successUrl: "https://example.com/payment/success",
    quantity: ["admin": 1]
)

let result = try await PortalPaymentApi.getPaymentUrl(
    paymentUrlRequestDto: body,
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
    PaymentUrlRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PaymentApi(config);

    const body: PaymentUrlRequestDto = {
        backUrl: "https://example.com/payment/back",
        successUrl: "https://example.com/payment/success",
        quantity: { "admin": 1 },
    };

    const response = await api.getPaymentUrl({ paymentUrlRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The absolute URL of the checkout page to open, or an empty result when the portal already has a paid plan or the billing service failed | [**StringWrapper**](../../models/string-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `backUrl`, `successUrl` or `quantity`, `backUrl` or `successUrl` does not start with `http://`, `https://` or `ftp://` or is longer than 255 characters, or `quantity` does not hold exactly one product, holds a quantity that is not greater than zero, or a product that is not a monthly plan | - | - |
| **402** | The portal already has more administrators, users, rooms or AI agents, or stores more data, than the plan in the requested quantity allows | - | - |
| **403** | The caller is not a DocSpace administrator, or the portal has no billing service configured | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**StringWrapper**](../../models/string-wrapper.md)

## Authorization

[Basic](../portal.md#basic), [OAuth2](../portal.md#oauth2) (scopes: read, write), [ApiKeyBearer](../portal.md#apikeybearer), [asc_auth_key](../portal.md#asc_auth_key), [Bearer](../portal.md#bearer), [OpenId](../portal.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
