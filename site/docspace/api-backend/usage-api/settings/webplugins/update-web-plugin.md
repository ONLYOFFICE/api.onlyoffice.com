# updateWebPlugin

> updateWebPlugin(name, WebPluginRequest, personal)

`PUT /api/2.0/settings/webplugins/{name}`

Update a web plugin

Switches an installed web plugin on or off and saves its settings string. Without `personal`, it changes a portal plugin. With `personal` set to true, it changes one of the caller's personal plugins. Take the name, in any case, from the `name` field of `GET api/2.0/settings/webplugins`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. With `personal` set to true, any signed-in user can call it, except a guest. A guest gets 403. The call also returns 403 while the installation turns off web plugins. With `personal`, it also returns 403 while the installation turns off personal plugins. While the portal limits developer tools to DocSpace admins, other callers can only switch a personal plugin off. A call with `enabled` true or with other settings returns 403. The call changes data. The body replaces the stored state and settings, so you can repeat the call with the same body. Switching a portal plugin on adds its manifest domains to the portal Content Security Policy. Switching it off removes them. Switching a plugin on can add domains that make a policy header too large. Then the call returns 403 but saves the new state. A personal plugin keeps its state for the caller alone. The call returns 400 if the body has no `settings` or `settings` is too long. If no plugin has this name, the call returns 404. To install a plugin, use `POST api/2.0/settings/webplugins`. With `personal`, the call returns 409 while another change of the caller's personal plugins is still running.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **name** | path | **String** | The plugin to change, by the manifest name `GET api/2.0/settings/webplugins` publishes as `name`, matched without regard to case. It is neither the localized display name nor the JavaScript object name in `pluginName`, so it cannot be read off the interface. | [required] [example: `example-plugin`] |
| **WebPluginRequest** | body | [**WebPluginRequest**](../../models/web-plugin-request.md) | The whole state the plugin is to have afterwards. It replaces what was stored instead of merging into it, so both the enabled flag and the settings have to be sent every time. | [required] |
| **personal** | query | **Boolean** | Whether the plugin to change is the calling user's personal plugin rather than a plugin of the portal. | [optional] [example: `false`] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/webplugins/example-plugin" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "settings": "{\"theme\":\"dark\",\"autoSave\":true}"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "settings": "{\"theme\":\"dark\",\"autoSave\":true}"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/webplugins/example-plugin", requestOptions)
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

var body = new WebPluginRequest(settings: "{\"theme\":\"dark\",\"autoSave\":true}");

await api.UpdateWebPluginAsync(name: "example-plugin", webPluginRequest: body);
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

	body := docspace_api_sdk.NewWebPluginRequest(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("{\"theme\":\"dark\",\"autoSave\":true}")),
	)

	_, err := client.SettingsWebpluginsAPI.
		UpdateWebPlugin(ctx, "example-plugin").
		WebPluginRequest(*body).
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
from docspace_api_sdk.api.settings.webplugins_api import WebpluginsApi
from docspace_api_sdk.models import WebPluginRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = WebpluginsApi(api_client)

    body = WebPluginRequest(settings="{\"theme\":\"dark\",\"autoSave\":true}")

    api.update_web_plugin(name="example-plugin", web_plugin_request=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.WebpluginsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        WebpluginsApi api = new WebpluginsApi(apiClient);

        WebPluginRequest body = new WebPluginRequest()
                .settings("{\"theme\":\"dark\",\"autoSave\":true}");

        api.updateWebPlugin(
                "example-plugin", // name
                body, // webPluginRequest
                null // personal
        );
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.WebpluginsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.WebPluginRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(WebpluginsApi::class.java)

    val body = WebPluginRequest(
        settings = "{\"theme\":\"dark\",\"autoSave\":true}"
    )

    val response = api.updateWebPlugin(name = "example-plugin", webPluginRequest = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\WebpluginsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\WebPluginRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new WebpluginsApi(null, $config);

$body = (new WebPluginRequest())
    ->setSettings("{\"theme\":\"dark\",\"autoSave\":true}");

$api->updateWebPlugin(name: "example-plugin", web_plugin_request: $body);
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

body = DocspaceApiSdk::WebPluginRequest.new(settings: '{"theme":"dark","autoSave":true}')

api.update_web_plugin('example-plugin', body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = WebPluginRequest(
    settings: "{\"theme\":\"dark\",\"autoSave\":true}"
)

try await SettingsWebpluginsApi.updateWebPlugin(
    name: "example-plugin",
    webPluginRequest: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    WebPluginRequest,
    WebpluginsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new WebpluginsApi(config);

    const body: WebPluginRequest = { settings: "{\"theme\":\"dark\",\"autoSave\":true}" };

    await api.updateWebPlugin({ name: "example-plugin", webPluginRequest: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The state and the settings of the web plugin are saved | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `settings`, or `settings` is longer than 4096 characters | - | - |
| **403** | The caller has no portal-settings right, or for a personal plugin is a guest, personal plugins are switched off for the installation, or the portal limits developer tools to administrators and a caller who is not a DocSpace admin sends `enabled` true or other settings; web plugins are switched off for the installation, or switching the plugin on would push the Content Security Policy header over its size limit | - | - |
| **404** | No web plugin with this manifest name is installed at the level asked for | - | - |
| **409** | Another change of the personal web plugins of the same member is still in progress; nothing was changed, and the call can be repeated | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
