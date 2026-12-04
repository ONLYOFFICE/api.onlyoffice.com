# createWebhook

> WebhooksConfigWrapper createWebhook(CreateWebhooksConfigRequestDto)

`POST /api/2.0/settings/webhook`

Create a webhook

Creates a webhook subscription of the portal. The portal then posts a signed JSON payload to `uri` when a subscribed event happens. Any signed-in user can call it, except a guest. A guest gets 403. If the portal restricts the developer tools, only DocSpace admins can call it. Other callers then get 403. The call changes data. A repeated call with the same `name` and `uri` returns 400. The response never contains the secret key. Before saving, the call sends a HEAD request to `uri` and does not follow redirects. If you leave out `ssl`, it is `true` for an `https` address and `false` for an `http` one. If `triggers` is 0, the subscription gets every event that the role of its creator allows. To find the triggers your role allows, use `GET api/2.0/settings/webhook/triggers`. A subscription delivers only while it is on, and only events that its creator can see. The call returns 400 if `name` or `uri` is empty, a value is too long, or `uri` is not allowed. It also returns 400 if `uri` answers the HEAD request with an error code. It also returns 400 if `secretKey` breaks the password rules or your role does not allow a trigger. For user or group events, `targetId` must name a user or group that you can see. If it does not, the call returns 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **CreateWebhooksConfigRequestDto** | body | [**CreateWebhooksConfigRequestDto**](../../models/create-webhooks-config-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/webhook" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Production Webhook",
    "uri": "https://example.com/webhook"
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
  "uri": "https://example.com/webhook"
});

const requestOptions = {
  method: "POST",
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

var body = new CreateWebhooksConfigRequestDto(
    name: "Production Webhook",
    uri: "https://example.com/webhook");

var result = await api.CreateWebhookAsync(createWebhooksConfigRequestDto: body);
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

	body := docspace_api_sdk.NewCreateWebhooksConfigRequestDto("Production Webhook", "https://example.com/webhook")

	result, _, err := client.SettingsWebhooksAPI.
		CreateWebhook(ctx).
		CreateWebhooksConfigRequestDto(*body).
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
from docspace_api_sdk.models import CreateWebhooksConfigRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = WebhooksApi(api_client)

    body = CreateWebhooksConfigRequestDto(name="Production Webhook", uri="https://example.com/webhook")

    result = api.create_webhook(create_webhooks_config_request_dto=body)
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

        CreateWebhooksConfigRequestDto body = new CreateWebhooksConfigRequestDto()
                .name("Production Webhook")
                .uri("https://example.com/webhook");

        WebhooksConfigWrapper result = api.createWebhook(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.WebhooksApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CreateWebhooksConfigRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(WebhooksApi::class.java)

    val body = CreateWebhooksConfigRequestDto(
        name = "Production Webhook",
        uri = "https://example.com/webhook"
    )

    val response = api.createWebhook(createWebhooksConfigRequestDto = body)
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
use OpenAPI\Client\Model\CreateWebhooksConfigRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new WebhooksApi(null, $config);

$body = (new CreateWebhooksConfigRequestDto())
    ->setName("Production Webhook")
    ->setUri("https://example.com/webhook");

$result = $api->createWebhook(create_webhooks_config_request_dto: $body);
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

body = DocspaceApiSdk::CreateWebhooksConfigRequestDto.new(
  name: 'Production Webhook',
  uri: 'https://example.com/webhook'
)

result = api.create_webhook(create_webhooks_config_request_dto: body)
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

let body = CreateWebhooksConfigRequestDto(
    name: "Production Webhook",
    uri: "https://example.com/webhook"
)

let result = try await SettingsWebhooksApi.createWebhook(
    createWebhooksConfigRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    CreateWebhooksConfigRequestDto,
    WebhooksApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new WebhooksApi(config);

    const body: CreateWebhooksConfigRequestDto = {
        name: "Production Webhook",
        uri: "https://example.com/webhook",
    };

    const response = await api.createWebhook({ createWebhooksConfigRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The created webhook subscription, without its secret key | [**WebhooksConfigWrapper**](../../models/webhooks-config-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read, `name` or `uri` is missing or empty, `name` or `secretKey` is longer than 50 characters or `targetId` longer than 255, the target URL is unusable or answers the HEAD request with a non-success code, or the secret key, a trigger flag or the `targetId` of user or group events was rejected: no user or group the creator may see has that ID, or the portal already has a subscription with the same `name` and `uri` | - | - |
| **403** | The caller is a `Guest`, or a non-admin caller while the developer tools are restricted | - | - |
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
