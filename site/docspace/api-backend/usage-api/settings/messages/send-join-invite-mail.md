# sendJoinInviteMail

> StringWrapper sendJoinInviteMail(AdminMessageBaseSettingsRequestDto)

`POST /api/2.0/settings/sendjoininvite`

Send an invitation email

Sends an email with a join link to the address in the request. This is the self-registration behind the register link of the sign-in page. First, the portal needs a trusted-domain policy, which `POST api/2.0/settings/maildomainsettings` saves. Without one, the call returns 405 to every caller. The `enabledJoin` field of `GET api/2.0/settings` shows whether the portal has such a policy. Anyone can call it without signing in. The call returns 400 if `email` is not a valid ASCII address or already belongs to a member. It also returns 400 if the address is outside the trusted domains of the policy. The invitee becomes a member only after following the link. The trusted-domain settings make the new member a user or a room admin. When the portal's paid places are taken, the new member is always a user. If the installation limits invitations, each sent email spends one of `invitationLimit`. A success returns a localized confirmation message. Do not repeat the call. Each call sends another email.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AdminMessageBaseSettingsRequestDto** | body | [**AdminMessageBaseSettingsRequestDto**](../../models/admin-message-base-settings-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/sendjoininvite" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "email": "admin@example.com"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/sendjoininvite", requestOptions)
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

var body = new AdminMessageBaseSettingsRequestDto(email: "admin@example.com");

var result = await api.SendJoinInviteMailAsync(adminMessageBaseSettingsRequestDto: body);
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

	body := docspace_api_sdk.NewAdminMessageBaseSettingsRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("admin@example.com")),
	)

	result, _, err := client.SettingsMessagesAPI.
		SendJoinInviteMail(ctx).
		AdminMessageBaseSettingsRequestDto(*body).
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
from docspace_api_sdk.models import AdminMessageBaseSettingsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = MessagesApi(api_client)

    body = AdminMessageBaseSettingsRequestDto(email="admin@example.com")

    result = api.send_join_invite_mail(admin_message_base_settings_request_dto=body)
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

        AdminMessageBaseSettingsRequestDto body = new AdminMessageBaseSettingsRequestDto()
                .email("admin@example.com");

        StringWrapper result = api.sendJoinInviteMail(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.MessagesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AdminMessageBaseSettingsRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(MessagesApi::class.java)

    val body = AdminMessageBaseSettingsRequestDto(
        email = "admin@example.com"
    )

    val response = api.sendJoinInviteMail(adminMessageBaseSettingsRequestDto = body)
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
use OpenAPI\Client\Model\AdminMessageBaseSettingsRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new MessagesApi(null, $config);

$body = (new AdminMessageBaseSettingsRequestDto())
    ->setEmail("admin@example.com");

$result = $api->sendJoinInviteMail(admin_message_base_settings_request_dto: $body);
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

body = DocspaceApiSdk::AdminMessageBaseSettingsRequestDto.new(email: 'admin@example.com')

result = api.send_join_invite_mail(admin_message_base_settings_request_dto: body)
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

let body = AdminMessageBaseSettingsRequestDto(
    email: "admin@example.com"
)

let result = try await SettingsMessagesApi.sendJoinInviteMail(
    adminMessageBaseSettingsRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AdminMessageBaseSettingsRequestDto,
    Configuration,
    MessagesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new MessagesApi(config);

    const body: AdminMessageBaseSettingsRequestDto = { email: "admin@example.com" };

    const response = await api.sendJoinInviteMail({
        adminMessageBaseSettingsRequestDto: body,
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
| **200** | A localized message confirming that the invitation with the join link has been sent | [**StringWrapper**](../../models/string-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `email`, the email address is malformed, internationalized or longer than 255 characters, lies outside the trusted domains, or already belongs to a member of the portal | - | - |
| **405** | The portal publishes no trusted-domain policy, so it has nothing to join | - | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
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
