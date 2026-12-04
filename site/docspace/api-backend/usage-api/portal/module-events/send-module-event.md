# sendModuleEvent

> sendModuleEvent(x-Module-Key, SendModuleEventRequest)

`POST /api/2.0/portal/moduleevents`

Send a module event

Sends one event from an integration module to the open DocSpace pages of the request host's portal. Set exactly one addressee, `user` or `room`. With `user`, only that portal user's open sessions receive it. With `room`, everyone in the portal subscribed to `plugin-{module}-{room}` receives it. Browsers receive the socket event `plugin:{module}:{event}` with `{ message }`. The key, not the body, sets `{module}`. Anyone can call it without signing in, with the module key in the `X-Module-Key` header. A missing or unknown key returns 401. The installation administrator issues each key for a list of portals. A key not allowed for this portal returns 403. The call only queues the event for delivery and stores nothing. A user with no open session never sees the event. Each repeated call delivers the event again. If the portal's payment has lapsed, the call returns 402. If `user` names no active user of this portal, the call returns 404. The call returns 400 for a missing body, an invalid event or room name, or not exactly one addressee. A body over 64 KB returns 413.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **x-Module-Key** | header | **String** | The secret key the installation administrator issued to the module. It is not a user or portal credential: the module the event belongs to is the one this key is configured for, so the key is the module's identity. | [optional] [example: `mk_Q2hhdE1vZHVsZUtleTIwMjYtMTAtMjM`] |
| **SendModuleEventRequest** | body | [**SendModuleEventRequest**](../../models/send-module-event-request.md) | The event to deliver. | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/portal/moduleevents" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/moduleevents", requestOptions)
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

var api = new ModuleEventsApi(config);

var body = new SendModuleEventRequest();

await api.SendModuleEventAsync(sendModuleEventRequest: body);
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

	body := docspace_api_sdk.NewSendModuleEventRequest()

	_, err := client.PortalModuleEventsAPI.
		SendModuleEvent(ctx).
		SendModuleEventRequest(*body).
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
from docspace_api_sdk.api.portal.module_events_api import ModuleEventsApi
from docspace_api_sdk.models import SendModuleEventRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ModuleEventsApi(api_client)

    body = SendModuleEventRequest()

    api.send_module_event(send_module_event_request=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Portal.ModuleEventsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        ModuleEventsApi api = new ModuleEventsApi(apiClient);

        SendModuleEventRequest body = new SendModuleEventRequest();

        api.sendModuleEvent(
                null, // xModuleKey
                body // sendModuleEventRequest
        );
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.ModuleEventsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SendModuleEventRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(ModuleEventsApi::class.java)

    val body = SendModuleEventRequest()

    val response = api.sendModuleEvent(sendModuleEventRequest = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Portal\ModuleEventsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\SendModuleEventRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ModuleEventsApi(null, $config);

$body = new SendModuleEventRequest();

$api->sendModuleEvent(send_module_event_request: $body);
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

api = DocspaceApiSdk::Portal::ModuleEventsApi.new

body = DocspaceApiSdk::SendModuleEventRequest.new

api.send_module_event(send_module_event_request: body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = SendModuleEventRequest()

try await PortalModuleEventsApi.sendModuleEvent(
    sendModuleEventRequest: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    ModuleEventsApi,
    SendModuleEventRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ModuleEventsApi(config);

    const body: SendModuleEventRequest = {};

    await api.sendModuleEvent({ sendModuleEventRequest: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The event was handed to the socket service for delivery | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The body is missing, the event or room name is invalid, or there is not exactly one addressee | - | - |
| **401** | The X-Module-Key header is missing or matches no configured module | - | - |
| **402** | The portal's payment has lapsed | - | - |
| **403** | The module key is not allowed for this portal | - | - |
| **404** | No active user of this portal has the given e-mail | - | - |
| **413** | The body is larger than 64 KB | - | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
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
