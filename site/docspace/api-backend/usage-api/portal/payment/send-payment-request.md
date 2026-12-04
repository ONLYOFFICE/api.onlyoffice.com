# sendPaymentRequest

> sendPaymentRequest(SalesRequestDto)

`POST /api/2.0/portal/payment/request`

Contact the sales team

Sends a message from the portal to the ONLYOFFICE sales team. Use it to ask for a quote, an invoice, or a plan that cannot be bought online. The team sends the answer to `email`. Requires a DocSpace admin. Other callers get 403. The call queues an email and changes no plan, quota, or payment. Do not repeat it. Each call sends the message again. The response has no body. The call returns 400 if `email` is not a valid address or a field is empty. By default, the limit is 10 calls a minute per user. More calls return 429.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **SalesRequestDto** | body | [**SalesRequestDto**](../../models/sales-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/portal/payment/request" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "John Doe",
    "email": "user@example.com",
    "message": "I would like to inquire about pricing"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "userName": "John Doe",
  "email": "user@example.com",
  "message": "I would like to inquire about pricing"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/payment/request", requestOptions)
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

var body = new SalesRequestDto(
    userName: "John Doe",
    email: "user@example.com",
    message: "I would like to inquire about pricing");

await api.SendPaymentRequestAsync(salesRequestDto: body);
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

	body := docspace_api_sdk.NewSalesRequestDto(
		"John Doe",
		"user@example.com",
		"I would like to inquire about pricing",
	)

	_, err := client.PortalPaymentAPI.
		SendPaymentRequest(ctx).
		SalesRequestDto(*body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.portal.payment_api import PaymentApi
from docspace_api_sdk.models import SalesRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PaymentApi(api_client)

    body = SalesRequestDto(
        user_name="John Doe",
        email="user@example.com",
        message="I would like to inquire about pricing",
    )

    api.send_payment_request(sales_request_dto=body)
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

        SalesRequestDto body = new SalesRequestDto()
                .userName("John Doe")
                .email("user@example.com")
                .message("I would like to inquire about pricing");

        api.sendPaymentRequest(body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.PaymentApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SalesRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PaymentApi::class.java)

    val body = SalesRequestDto(
        userName = "John Doe",
        email = "user@example.com",
        message = "I would like to inquire about pricing"
    )

    val response = api.sendPaymentRequest(salesRequestDto = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Portal\PaymentApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\SalesRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PaymentApi(null, $config);

$body = (new SalesRequestDto())
    ->setUserName("John Doe")
    ->setEmail("user@example.com")
    ->setMessage("I would like to inquire about pricing");

$api->sendPaymentRequest(sales_request_dto: $body);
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

body = DocspaceApiSdk::SalesRequestDto.new(
  user_name: 'John Doe',
  email: 'user@example.com',
  message: 'I would like to inquire about pricing'
)

api.send_payment_request(sales_request_dto: body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = SalesRequestDto(
    userName: "John Doe",
    email: "user@example.com",
    message: "I would like to inquire about pricing"
)

try await PortalPaymentApi.sendPaymentRequest(
    salesRequestDto: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    PaymentApi,
    SalesRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PaymentApi(config);

    const body: SalesRequestDto = {
        userName: "John Doe",
        email: "user@example.com",
        message: "I would like to inquire about pricing",
    };

    await api.sendPaymentRequest({ salesRequestDto: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The message has been handed to the mail service; the response carries no content | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | `email` is not a well-formed address, or one of the required fields is empty | - | - |
| **403** | The caller is not a DocSpace administrator | - | - |
| **429** | This user has made more than ten requests in a minute | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](../portal.md#basic), [OAuth2](../portal.md#oauth2) (scopes: read, write), [ApiKeyBearer](../portal.md#apikeybearer), [asc_auth_key](../portal.md#asc_auth_key), [Bearer](../portal.md#bearer), [OpenId](../portal.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
