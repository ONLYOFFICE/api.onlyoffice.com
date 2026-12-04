# enableWebhook

> WebhooksConfigWrapper enableWebhook(UpdateWebhooksConfigRequestDto)

`PUT /api/2.0/settings/webhook/enable`

Switch a webhook on or off

Turns a webhook subscription on or off and keeps its other parameters. The call reads only `id` and `enabled` from the body. The schema still requires `name` and `uri`, but the call ignores their values. To change other fields, use `PUT api/2.0/settings/webhook`. Any signed-in user can call it, except a guest. A guest gets 403. The portal owner and DocSpace admins can switch any subscription. Other users can switch only the subscriptions they created and get 403 for others. If the portal restricts the developer tools, users who are not DocSpace admins get 403 too. The call changes data. You can repeat it with the same body. If no subscription has this `id`, the call returns 404 before the access check. Turning a subscription off checks nothing. Turning it on checks the stored values again. The call sends a HEAD request to the stored address. It checks the stored secret against the current password rules. It checks the stored triggers against the current role of the subscription's creator. If any of these checks fails, the call returns 400. So you cannot turn on a subscription whose address no longer answers. A deleted `targetId` is not checked. Update the subscription first.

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
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/webhook/enable" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/webhook/enable", requestOptions)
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

var result = await api.EnableWebhookAsync(updateWebhooksConfigRequestDto: body);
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
		EnableWebhook(ctx).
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

    result = api.enable_webhook(update_webhooks_config_request_dto=body)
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

        WebhooksConfigWrapper result = api.enableWebhook(body);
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

    val response = api.enableWebhook(updateWebhooksConfigRequestDto = body)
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

$result = $api->enableWebhook(update_webhooks_config_request_dto: $body);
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

result = api.enable_webhook(update_webhooks_config_request_dto: body)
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

let result = try await SettingsWebhooksApi.enableWebhook(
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

    const response = await api.enableWebhook({ updateWebhooksConfigRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The webhook subscription in its new state, without its secret key | [**WebhooksConfigWrapper**](../../models/webhooks-config-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `id`, `name` or `uri` is missing or empty, `name` or `secretKey` is longer than 50 characters or `targetId` longer than 255, although this call reads only `id` and `enabled`, or on switching on the saved target answers the HEAD request with a non-success code or the saved secret no longer passes the password rules, or a saved trigger is no longer open to the creator's role | - | - |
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
