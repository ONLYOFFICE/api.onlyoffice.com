# applyPromoCode

> PromoCodeWrapper applyPromoCode(ApplyPromoCodeRequestDto)

`POST /api/2.0/portal/payment/promocode`

Redeem a promo code

Redeems a promo code for the portal and credits its bonus money to the bonus balance. Requires the payer of the portal, whatever the payer's role. The payer is the portal user whose email is the email of the billing customer. Other callers get 403, including the owner and DocSpace admins who do not pay. The call also returns 403 if the installation has no billing service. The call returns 404 if billing does not know the portal as a customer or does not answer. The billing customer needs a payment method set that has not expired. Without one, the call returns 402 with the message `payment_method_required`. To attach one, use `GET api/2.0/portal/payment/checkoutsetupurl`. The call changes data. A repeated call returns 400 if the billing service does not accept the same code twice. If the billing service refuses the code, the call returns 400 and credits nothing. The error message is then the billing reason code, such as `promo_not_found` or `promo_expired`. The call removes spaces around `promoCode`, then returns 400 if it is empty or too long. The answer says whether the bonus is credited already (`status` Completed) or later (Pending). To see the bonus, use `GET api/2.0/portal/payment/customer/goodwill`. A pending bonus appears there later. If the billing service cannot be reached or fails while it redeems the code, the call returns 402. After 402 or another server error, the bonus may be credited all the same. So read the bonus balance before you try the same code again. By default, the limit is 10 calls a minute per user. More calls return 429.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **ApplyPromoCodeRequestDto** | body | [**ApplyPromoCodeRequestDto**](../../models/apply-promo-code-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/portal/payment/promocode" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "promoCode": "K7QX-M42P-9TRB"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "promoCode": "K7QX-M42P-9TRB"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/payment/promocode", requestOptions)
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

var body = new ApplyPromoCodeRequestDto(promoCode: "K7QX-M42P-9TRB");

var result = await api.ApplyPromoCodeAsync(applyPromoCodeRequestDto: body);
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

	body := docspace_api_sdk.NewApplyPromoCodeRequestDto("K7QX-M42P-9TRB")

	result, _, err := client.PortalPaymentAPI.
		ApplyPromoCode(ctx).
		ApplyPromoCodeRequestDto(*body).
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
from docspace_api_sdk.models import ApplyPromoCodeRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PaymentApi(api_client)

    body = ApplyPromoCodeRequestDto(promo_code="K7QX-M42P-9TRB")

    result = api.apply_promo_code(apply_promo_code_request_dto=body)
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

        ApplyPromoCodeRequestDto body = new ApplyPromoCodeRequestDto().promoCode("K7QX-M42P-9TRB");

        PromoCodeWrapper result = api.applyPromoCode(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.PaymentApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.ApplyPromoCodeRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PaymentApi::class.java)

    val body = ApplyPromoCodeRequestDto(promoCode = "K7QX-M42P-9TRB")

    val response = api.applyPromoCode(applyPromoCodeRequestDto = body)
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
use OpenAPI\Client\Model\ApplyPromoCodeRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PaymentApi(null, $config);

$body = (new ApplyPromoCodeRequestDto())
    ->setPromoCode("K7QX-M42P-9TRB");

$result = $api->applyPromoCode(apply_promo_code_request_dto: $body);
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

body = DocspaceApiSdk::ApplyPromoCodeRequestDto.new(promo_code: 'K7QX-M42P-9TRB')

result = api.apply_promo_code(apply_promo_code_request_dto: body)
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

let body = ApplyPromoCodeRequestDto(promoCode: "K7QX-M42P-9TRB")

let result = try await PortalPaymentApi.applyPromoCode(
    applyPromoCodeRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    ApplyPromoCodeRequestDto,
    Configuration,
    PaymentApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PaymentApi(config);

    const body: ApplyPromoCodeRequestDto = { promoCode: "K7QX-M42P-9TRB" };

    const response = await api.applyPromoCode({ applyPromoCodeRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Whether the bonus is credited already or later, with its amount, currency and expiry | [**PromoCodeWrapper**](../../models/promo-code-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `promoCode`, `promoCode` is empty or longer than 100 characters, or the billing service refused the code; the message is its reason code, such as `promo_not_found` | - | - |
| **402** | The billing customer has no payment method set or it has expired (`payment_method_required`), or the billing service could not be reached, failed, or does not know this portal while it redeems the code | - | - |
| **403** | The caller is not the payer of this portal, or the portal has no billing service configured | - | - |
| **404** | This portal has no billing customer, or the billing service did not answer when the customer was read | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**PromoCodeWrapper**](../../models/promo-code-wrapper.md)

## Authorization

[Basic](../portal.md#basic), [OAuth2](../portal.md#oauth2) (scopes: read, write), [ApiKeyBearer](../portal.md#apikeybearer), [asc_auth_key](../portal.md#asc_auth_key), [Bearer](../portal.md#bearer), [OpenId](../portal.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
