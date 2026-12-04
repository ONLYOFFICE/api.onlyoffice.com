# setMemberWebPlugin

> MemberWebPluginWrapper setMemberWebPlugin(userId, name, SetMemberWebPluginRequest)

`PUT /api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`

Switch a member's web plugin

Switches a personal web plugin of a member on or off for that member. Take the member from `createBy` and the name from `name` of `GET api/2.0/settings/personalwebplugins/plugins`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call also returns 403 while the installation turns off web plugins. It works on the plugins of every member, the owner included. The call changes data, and you can repeat it with the same body. A call that keeps the state changes nothing. The call ignores the case of the name. It keeps the settings the member saved. The member can switch the plugin on again. A member who is not a DocSpace admin cannot while the portal limits developer tools to administrators. Nor can a guest, or anyone while the installation turns off personal plugins. The call returns 400 if `userId` is not a valid GUID or the body cannot be read. It returns 404 if the member has no plugin with this name. To remove the plugin, use `DELETE api/2.0/settings/personalwebplugins/plugins/{userId}/{name}`. The call returns 409 while another change of the member's personal plugins is still running.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **userId** | path | **UUID** (uuid) | The member who installed the plugin for themselves: the `id` of the `createBy` object that `GET api/2.0/settings/personalwebplugins/plugins` returns with the plugin. | [required] [example: `3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60`] |
| **name** | path | **String** | The plugin, by the manifest name that `GET api/2.0/settings/personalwebplugins/plugins` publishes as `name`. | [required] [example: `example-plugin`] |
| **SetMemberWebPluginRequest** | body | [**SetMemberWebPluginRequest**](../../models/set-member-web-plugin-request.md) | The state the plugin is to have for the member. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/personalwebplugins/plugins/3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60/example-plugin" \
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
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/personalwebplugins/plugins/3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60/example-plugin", requestOptions)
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

var api = new WebpluginsApi(config);

var body = new SetMemberWebPluginRequest();

var result = await api.SetMemberWebPluginAsync(
    userId: Guid.Parse("3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60"),
    name: "example-plugin",
    setMemberWebPluginRequest: body);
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

	body := docspace_api_sdk.NewSetMemberWebPluginRequest()

	result, _, err := client.SettingsWebpluginsAPI.
		SetMemberWebPlugin(ctx, "3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60", "example-plugin").
		SetMemberWebPluginRequest(*body).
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
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.settings.webplugins_api import WebpluginsApi
from docspace_api_sdk.models import SetMemberWebPluginRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = WebpluginsApi(api_client)

    body = SetMemberWebPluginRequest()

    result = api.set_member_web_plugin(
        user_id=UUID("3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60"),
        name="example-plugin",
        set_member_web_plugin_request=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.WebpluginsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        WebpluginsApi api = new WebpluginsApi(apiClient);

        SetMemberWebPluginRequest body = new SetMemberWebPluginRequest();

        MemberWebPluginWrapper result = api.setMemberWebPlugin(
                UUID.fromString("3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60"), // userId
                "example-plugin", // name
                body // setMemberWebPluginRequest
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.WebpluginsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SetMemberWebPluginRequest

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(WebpluginsApi::class.java)

    val body = SetMemberWebPluginRequest()

    val response = api.setMemberWebPlugin(
        userId = UUID.fromString("3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60"),
        name = "example-plugin",
        setMemberWebPluginRequest = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\WebpluginsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\SetMemberWebPluginRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new WebpluginsApi(null, $config);

$body = new SetMemberWebPluginRequest();

$result = $api->setMemberWebPlugin(
    user_id: "3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60",
    name: "example-plugin",
    set_member_web_plugin_request: $body
);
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

api = DocspaceApiSdk::Settings::WebpluginsApi.new

body = DocspaceApiSdk::SetMemberWebPluginRequest.new

result = api.set_member_web_plugin(
  '3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60',
  'example-plugin',
  body
)
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import Foundation
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = SetMemberWebPluginRequest()

let result = try await SettingsWebpluginsApi.setMemberWebPlugin(
    userId: UUID(uuidString: "3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60")!,
    name: "example-plugin",
    setMemberWebPluginRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    SetMemberWebPluginRequest,
    WebpluginsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new WebpluginsApi(config);

    const body: SetMemberWebPluginRequest = {};

    const response = await api.setMemberWebPlugin({
        userId: "3e2c6a1f-8f1b-4c2e-9a6d-1b2c3d4e5f60",
        name: "example-plugin",
        setMemberWebPluginRequest: body,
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
| **200** | The personal web plugin of the member after the change | [**MemberWebPluginWrapper**](../../models/member-web-plugin-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The member identifier is not a valid GUID, or the request body cannot be read | - | - |
| **403** | The caller has no portal-settings right, or the installation turns off web plugins | - | - |
| **404** | The member has no personal web plugin with this manifest name | - | - |
| **409** | Another change of the personal web plugins of the same member is still in progress; nothing was changed, and the call can be repeated | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**MemberWebPluginWrapper**](../../models/member-web-plugin-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
