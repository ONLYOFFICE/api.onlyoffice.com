# setNotificationSettings

> NotificationSettingsWrapper setNotificationSettings(NotificationSettingsRequestDto)

`POST /api/2.0/settings/notification`

Set notification status

Turns one kind of notification on or off for the calling user. Kinds 0 and 1 of `type` are the new-item badges and the room activity letters. Kinds 2 and 3 are the daily feed digest and the tips letters. Any signed-in user can call it, including a guest. It changes data only in the caller's own settings. You can repeat it with the same body. With badges off, the Files responses show `new` as 0 and mark files as muted. With room activity off, the hourly room digest and immediate room letters, such as mentions, stop. Turning off kind 2 or 3 stops the daily digest or the tips letters. The call returns the request as sent, not the stored state. If `type` is not one of these kinds, the call stores nothing but still returns it. So check the result with `GET api/2.0/settings/notification/{type}`. The call returns 400 if the body cannot be read or has no `type`. To mute a single room, use `POST api/2.0/settings/notification/rooms`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **NotificationSettingsRequestDto** | body | [**NotificationSettingsRequestDto**](../../models/notification-settings-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/notification" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "type": 0
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "type": 0
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/notification", requestOptions)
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

var api = new NotificationsApi(config);

var body = new NotificationSettingsRequestDto(type: NotificationType.Badges);

var result = await api.SetNotificationSettingsAsync(notificationSettingsRequestDto: body);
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

	body := docspace_api_sdk.NewNotificationSettingsRequestDto(docspace_api_sdk.NOTIFICATIONTYPE_Badges)

	result, _, err := client.SettingsNotificationsAPI.
		SetNotificationSettings(ctx).
		NotificationSettingsRequestDto(*body).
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
from docspace_api_sdk.api.settings.notifications_api import NotificationsApi
from docspace_api_sdk.models import (
    NotificationSettingsRequestDto,
    NotificationType,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = NotificationsApi(api_client)

    body = NotificationSettingsRequestDto(type=NotificationType.Badges)

    result = api.set_notification_settings(notification_settings_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.NotificationsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        NotificationsApi api = new NotificationsApi(apiClient);

        NotificationSettingsRequestDto body = new NotificationSettingsRequestDto()
                .type(NotificationType.Badges);

        NotificationSettingsWrapper result = api.setNotificationSettings(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.NotificationsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.NotificationSettingsRequestDto
import onlyoffice.docspace.api.sdk.models.NotificationType

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(NotificationsApi::class.java)

    val body = NotificationSettingsRequestDto(
        type = NotificationType.Badges
    )

    val response = api.setNotificationSettings(notificationSettingsRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\NotificationsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\NotificationSettingsRequestDto;
use OpenAPI\Client\Model\NotificationType;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new NotificationsApi(null, $config);

$body = (new NotificationSettingsRequestDto())
    ->setType(NotificationType::BADGES);

$result = $api->setNotificationSettings(notification_settings_request_dto: $body);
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

api = DocspaceApiSdk::Settings::NotificationsApi.new

body = DocspaceApiSdk::NotificationSettingsRequestDto.new(type: DocspaceApiSdk::NotificationType::Badges)

result = api.set_notification_settings(notification_settings_request_dto: body)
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

let body = NotificationSettingsRequestDto(
    type: NotificationType.Badges
)

let result = try await SettingsNotificationsApi.setNotificationSettings(
    notificationSettingsRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    NotificationSettingsRequestDto,
    NotificationType,
    NotificationsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new NotificationsApi(config);

    const body: NotificationSettingsRequestDto = { type: NotificationType.Badges };

    const response = await api.setNotificationSettings({
        notificationSettingsRequestDto: body,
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
| **200** | The notification kind and state as they were sent in the request | [**NotificationSettingsWrapper**](../../models/notification-settings-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `type` | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**NotificationSettingsWrapper**](../../models/notification-settings-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
