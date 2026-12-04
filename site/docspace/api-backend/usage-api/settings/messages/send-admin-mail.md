# sendAdminMail

> StringWrapper sendAdminMail(AdminMessageSettingsRequestDto)

`POST /api/2.0/settings/sendadmmail`

Send a message to the administrator

Sends a message to the DocSpace admins from someone who cannot get into the portal. This is the contact form of the sign-in page. First, turn the form on with `POST api/2.0/settings/messagesettings`. While the portal's payment has lapsed, the form works without that. The `enableAdmMess` field of `GET api/2.0/settings` shows whether the form works. Anyone can call it without signing in. The call returns 400 if `email` is not a valid address or `message` is empty without its markup. If the caller is not signed in and the installation has a CAPTCHA, `recaptchaResponse` must carry a solved challenge. If it is missing or not accepted, the call returns 403. The call queues the letter to the admins subscribed to admin notifications. So a success means that the portal accepted the message, not that anyone read it. It returns a localized confirmation message. Do not repeat it, since each call sends another letter. The portal limits attempts per network address. More attempts return 429.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AdminMessageSettingsRequestDto** | body | [**AdminMessageSettingsRequestDto**](../../models/admin-message-settings-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/sendadmmail" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, this is a test message from the administrator.",
    "email": "user@example.com"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "message": "Hello, this is a test message from the administrator.",
  "email": "user@example.com"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/sendadmmail", requestOptions)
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

var api = new MessagesApi(config);

var body = new AdminMessageSettingsRequestDto(
    message: "Hello, this is a test message from the administrator.",
    email: "user@example.com");

var result = await api.SendAdminMailAsync(adminMessageSettingsRequestDto: body);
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

	body := docspace_api_sdk.NewAdminMessageSettingsRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Hello, this is a test message from the administrator.")),
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("user@example.com")),
	)

	result, _, err := client.SettingsMessagesAPI.
		SendAdminMail(ctx).
		AdminMessageSettingsRequestDto(*body).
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
from docspace_api_sdk.api.settings.messages_api import MessagesApi
from docspace_api_sdk.models import AdminMessageSettingsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = MessagesApi(api_client)

    body = AdminMessageSettingsRequestDto(
        message="Hello, this is a test message from the administrator.",
        email="user@example.com",
    )

    result = api.send_admin_mail(admin_message_settings_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.MessagesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        MessagesApi api = new MessagesApi(apiClient);

        AdminMessageSettingsRequestDto body = new AdminMessageSettingsRequestDto()
                .message("Hello, this is a test message from the administrator.")
                .email("user@example.com");

        StringWrapper result = api.sendAdminMail(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.MessagesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AdminMessageSettingsRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(MessagesApi::class.java)

    val body = AdminMessageSettingsRequestDto(
        message = "Hello, this is a test message from the administrator.",
        email = "user@example.com"
    )

    val response = api.sendAdminMail(adminMessageSettingsRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\MessagesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AdminMessageSettingsRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new MessagesApi(null, $config);

$body = (new AdminMessageSettingsRequestDto())
    ->setMessage("Hello, this is a test message from the administrator.")
    ->setEmail("user@example.com");

$result = $api->sendAdminMail(admin_message_settings_request_dto: $body);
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

api = DocspaceApiSdk::Settings::MessagesApi.new

body = DocspaceApiSdk::AdminMessageSettingsRequestDto.new(
  message: 'Hello, this is a test message from the administrator.',
  email: 'user@example.com'
)

result = api.send_admin_mail(admin_message_settings_request_dto: body)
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

let body = AdminMessageSettingsRequestDto(
    message: "Hello, this is a test message from the administrator.",
    email: "user@example.com"
)

let result = try await SettingsMessagesApi.sendAdminMail(
    adminMessageSettingsRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AdminMessageSettingsRequestDto,
    Configuration,
    MessagesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new MessagesApi(config);

    const body: AdminMessageSettingsRequestDto = {
        message: "Hello, this is a test message from the administrator.",
        email: "user@example.com",
    };

    const response = await api.sendAdminMail({ adminMessageSettingsRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | A localized message confirming that the message has been queued for the portal administrators | [**StringWrapper**](../../models/string-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `email` or `message`, the email address is malformed or longer than 255 characters, or the message is longer than 255 characters or empty once its markup is stripped | - | - |
| **403** | The caller is not signed in, the installation has a CAPTCHA configured, and `recaptchaResponse` is missing or not accepted | - | - |
| **429** | Too many contact attempts came from the same address within the rate-limit window | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**StringWrapper**](../../models/string-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
