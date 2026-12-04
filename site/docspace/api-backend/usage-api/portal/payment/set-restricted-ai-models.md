# setRestrictedAiModels

> RestrictedAiModelsWrapper setRestrictedAiModels(SetRestrictedAiModelsRequestDto)

`PUT /api/2.0/portal/payment/ai-model/restrictions`

Set restricted AI models

Replaces the whole set of AI chat models that are barred on the portal. To bar one more model, send it together with the models already barred. To lift a restriction, leave the model out. An empty set lifts all restrictions. First, read the current set from `GET api/2.0/portal/payment/ai-model/restrictions`. Take the model IDs from `GET api/2.0/portal/payment/ai-prices`. If the portal has no billing customer, the call returns 404. AI tools must be on, and you turn it on with `POST api/2.0/portal/payment/servicestate`. While AI tools is off, the call returns 403. Requires a DocSpace admin. Other callers get 403. It also returns 403 if the installation has no billing service or no AI gateway. The call changes data, and you can repeat it with the same body. The set applies from the next AI request. The AI gateway applies the new set from the next AI request, also in open conversations. The call returns the stored set. If `models` is missing or has a null entry, the call returns 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **SetRestrictedAiModelsRequestDto** | body | [**SetRestrictedAiModelsRequestDto**](../../models/set-restricted-ai-models-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/portal/payment/ai-model/restrictions" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "models": [
      "model1",
      "model2"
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
  "models": [
    "model1",
    "model2"
  ]
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/payment/ai-model/restrictions", requestOptions)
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

var body = new SetRestrictedAiModelsRequestDto(models: new List<string> { "model1", "model2" });

var result = await api.SetRestrictedAiModelsAsync(setRestrictedAiModelsRequestDto: body);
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

	body := docspace_api_sdk.NewSetRestrictedAiModelsRequestDto([]string{"model1", "model2"})

	result, _, err := client.PortalPaymentAPI.
		SetRestrictedAiModels(ctx).
		SetRestrictedAiModelsRequestDto(*body).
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
from docspace_api_sdk.models import SetRestrictedAiModelsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PaymentApi(api_client)

    body = SetRestrictedAiModelsRequestDto(models=["model1", "model2"])

    result = api.set_restricted_ai_models(set_restricted_ai_models_request_dto=body)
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

import java.util.Arrays;
import java.util.LinkedHashSet;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        PaymentApi api = new PaymentApi(apiClient);

        SetRestrictedAiModelsRequestDto body = new SetRestrictedAiModelsRequestDto()
                .models(new LinkedHashSet<>(Arrays.asList("model1", "model2")));

        RestrictedAiModelsWrapper result = api.setRestrictedAiModels(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.PaymentApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SetRestrictedAiModelsRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PaymentApi::class.java)

    val body = SetRestrictedAiModelsRequestDto(
        models = setOf("model1", "model2")
    )

    val response = api.setRestrictedAiModels(setRestrictedAiModelsRequestDto = body)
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
use OpenAPI\Client\Model\SetRestrictedAiModelsRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PaymentApi(null, $config);

$body = (new SetRestrictedAiModelsRequestDto())
    ->setModels(["model1", "model2"]);

$result = $api->setRestrictedAiModels(set_restricted_ai_models_request_dto: $body);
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

body = DocspaceApiSdk::SetRestrictedAiModelsRequestDto.new(models: ['model1', 'model2'])

result = api.set_restricted_ai_models(set_restricted_ai_models_request_dto: body)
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

let body = SetRestrictedAiModelsRequestDto(
    models: ["model1", "model2"]
)

let result = try await PortalPaymentApi.setRestrictedAiModels(
    setRestrictedAiModelsRequestDto: body,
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
    SetRestrictedAiModelsRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PaymentApi(config);

    const body: SetRestrictedAiModelsRequestDto = {
        models: new Set(["model1", "model2"]),
    };

    const response = await api.setRestrictedAiModels({
        setRestrictedAiModelsRequestDto: body,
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
| **200** | The set of barred AI chat models as it was stored | [**RestrictedAiModelsWrapper**](../../models/restricted-ai-models-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read, or `models` is missing, `null` or holds a `null` entry | - | - |
| **403** | The caller has no portal-settings right or is not a DocSpace administrator, the installation has no billing service or no AI gateway configured, or the AI tools wallet service is off for the portal | - | - |
| **404** | This portal has no billing customer yet | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**RestrictedAiModelsWrapper**](../../models/restricted-ai-models-wrapper.md)

## Authorization

[Basic](../portal.md#basic), [OAuth2](../portal.md#oauth2) (scopes: read, write), [ApiKeyBearer](../portal.md#apikeybearer), [asc_auth_key](../portal.md#asc_auth_key), [Bearer](../portal.md#bearer), [OpenId](../portal.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
