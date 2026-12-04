# updateWebhook

> WebhooksConfigWrapper updateWebhook(UpdateWebhooksConfigRequestDto)

`PUT /api/2.0/settings/webhook`

Update a webhook

Changes all parameters of a webhook subscription that the body names by `id`. The call overwrites every stored field with the body. So a left-out `enabled`, `triggers`, or `targetId` becomes `false`, 0, or empty. First read the current values with `GET api/2.0/settings/webhook`. Then send back the values that must stay. Two fields are exceptions. An empty `secretKey` keeps the stored secret. A left-out `ssl` keeps the stored setting. So pass `ssl` when you move the target between `http` and `https`. Any signed-in user can call it, except a guest. A guest gets 403. The portal owner and DocSpace admins can change any subscription. Other users can change only the subscriptions they created and get 403 for others. If the portal restricts the developer tools, users who are not DocSpace admins get 403 too. The call changes data. You can repeat it with the same body. A missing `name` or `uri` returns 400 before any other check. If no subscription has this `id`, the call returns 404 before the access check. Then the call checks the body as `POST api/2.0/settings/webhook` does. It checks the triggers against the role of the subscription's creator, not of the caller. If a check fails, the call returns 400. To turn a subscription on or off only, use `PUT api/2.0/settings/webhook/enable`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **UpdateWebhooksConfigRequestDto** | body | [**UpdateWebhooksConfigRequestDto**](../../models/update-webhooks-config-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/webhook" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Production Webhook",
    "uri": "https://example.com/webhook",
    "id": 1
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "name": "Production Webhook",
  "uri": "https://example.com/webhook",
  "id": 1
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/webhook", requestOptions)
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

var api = new WebhooksApi(config);

var body = new UpdateWebhooksConfigRequestDto(id: 1) { Name = "Production Webhook", Uri = "https://example.com/webhook" };

var result = await api.UpdateWebhookAsync(updateWebhooksConfigRequestDto: body);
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

	body := docspace_api_sdk.NewUpdateWebhooksConfigRequestDto("Production Webhook", "https://example.com/webhook", 1)

	result, _, err := client.SettingsWebhooksAPI.
		UpdateWebhook(ctx).
		UpdateWebhooksConfigRequestDto(*body).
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
from docspace_api_sdk.api.settings.webhooks_api import WebhooksApi
from docspace_api_sdk.models import UpdateWebhooksConfigRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = WebhooksApi(api_client)

    body = UpdateWebhooksConfigRequestDto(
        name="Production Webhook",
        uri="https://example.com/webhook",
        id=1,
    )

    result = api.update_webhook(update_webhooks_config_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.WebhooksApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        WebhooksApi api = new WebhooksApi(apiClient);

        UpdateWebhooksConfigRequestDto body = new UpdateWebhooksConfigRequestDto()
                .name("Production Webhook")
                .uri("https://example.com/webhook")
                .id(1);

        WebhooksConfigWrapper result = api.updateWebhook(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.WebhooksApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.UpdateWebhooksConfigRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(WebhooksApi::class.java)

    val body = UpdateWebhooksConfigRequestDto(
        name = "Production Webhook",
        uri = "https://example.com/webhook",
        id = 1
    )

    val response = api.updateWebhook(updateWebhooksConfigRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\WebhooksApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\UpdateWebhooksConfigRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new WebhooksApi(null, $config);

$body = (new UpdateWebhooksConfigRequestDto())
    ->setName("Production Webhook")
    ->setUri("https://example.com/webhook")
    ->setId(1);

$result = $api->updateWebhook(update_webhooks_config_request_dto: $body);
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

api = DocspaceApiSdk::Settings::WebhooksApi.new

body = DocspaceApiSdk::UpdateWebhooksConfigRequestDto.new(
  name: 'Production Webhook',
  uri: 'https://example.com/webhook',
  id: 1
)

result = api.update_webhook(update_webhooks_config_request_dto: body)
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

let body = UpdateWebhooksConfigRequestDto(
    name: "Production Webhook",
    uri: "https://example.com/webhook",
    id: 1
)

let result = try await SettingsWebhooksApi.updateWebhook(
    updateWebhooksConfigRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    UpdateWebhooksConfigRequestDto,
    WebhooksApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new WebhooksApi(config);

    const body: UpdateWebhooksConfigRequestDto = {
        name: "Production Webhook",
        uri: "https://example.com/webhook",
        id: 1,
    };

    const response = await api.updateWebhook({ updateWebhooksConfigRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The updated webhook subscription, without its secret key | [**WebhooksConfigWrapper**](../../models/webhooks-config-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `id`, `name` or `uri` is missing or empty, `name` or `secretKey` is longer than 50 characters or `targetId` longer than 255, the target URL is unusable or answers the HEAD request with a non-success code, or the secret key, a trigger flag or the `targetId` of user or group events was rejected: no user or group the subscription's creator may see has that ID | - | - |
| **403** | The subscription belongs to another member, or the caller may not use webhooks at all | - | - |
| **404** | No webhook subscription with this ID exists in the portal | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**WebhooksConfigWrapper**](../../models/webhooks-config-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
