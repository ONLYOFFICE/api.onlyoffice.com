# saveMailDomainSettings

> StringWrapper saveMailDomainSettings(MailDomainSettingsRequestDto)

`POST /api/2.0/settings/maildomainsettings`

Save the mail domain settings

Changes the trusted mail domains of the portal. People with an email address in these domains can join the portal without an invitation. The `type` value picks the mode: no trusted domains, the domains of `domains`, or any domain. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. The call changes data. You can repeat it with the same body. For the `Custom` mode, the call trims and lowercases each domain. For other modes, it ignores `domains`. It returns a confirmation text, not the saved settings. To read them, use `GET api/2.0/settings`. The call returns 400 for a missing field, an empty `Custom` list, or an empty or malformed domain. In that case, it saves nothing.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **MailDomainSettingsRequestDto** | body | [**MailDomainSettingsRequestDto**](../../models/mail-domain-settings-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/maildomainsettings" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "type": 0,
    "domains": [
      "example.com",
      "company.com"
    ],
    "inviteUsersAsVisitors": false
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "type": 0,
  "domains": [
    "example.com",
    "company.com"
  ],
  "inviteUsersAsVisitors": false
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/maildomainsettings", requestOptions)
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

var api = new CommonSettingsApi(config);

var body = new MailDomainSettingsRequestDto(
    type: TenantTrustedDomainsType.None,
    domains: new List<string> { "example.com", "company.com" },
    inviteUsersAsVisitors: false);

var result = await api.SaveMailDomainSettingsAsync(mailDomainSettingsRequestDto: body);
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

	body := docspace_api_sdk.NewMailDomainSettingsRequestDto(
		docspace_api_sdk.TENANTTRUSTEDDOMAINSTYPE_None,
		[]string{"example.com", "company.com"},
		false,
	)

	result, _, err := client.SettingsCommonSettingsAPI.
		SaveMailDomainSettings(ctx).
		MailDomainSettingsRequestDto(*body).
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
from docspace_api_sdk.api.settings.common_settings_api import CommonSettingsApi
from docspace_api_sdk.models import (
    MailDomainSettingsRequestDto,
    TenantTrustedDomainsType,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = CommonSettingsApi(api_client)

    body = MailDomainSettingsRequestDto(
        type=TenantTrustedDomainsType.None_,
        domains=["example.com", "company.com"],
        invite_users_as_visitors=False,
    )

    result = api.save_mail_domain_settings(mail_domain_settings_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.CommonSettingsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        CommonSettingsApi api = new CommonSettingsApi(apiClient);

        MailDomainSettingsRequestDto body = new MailDomainSettingsRequestDto()
                .type(TenantTrustedDomainsType.None)
                .domains(Arrays.asList("example.com", "company.com"))
                .inviteUsersAsVisitors(false);

        StringWrapper result = api.saveMailDomainSettings(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.CommonSettingsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.MailDomainSettingsRequestDto
import onlyoffice.docspace.api.sdk.models.TenantTrustedDomainsType

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(CommonSettingsApi::class.java)

    val body = MailDomainSettingsRequestDto(
        type = TenantTrustedDomainsType.None,
        domains = listOf("example.com", "company.com"),
        inviteUsersAsVisitors = false
    )

    val response = api.saveMailDomainSettings(mailDomainSettingsRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\CommonSettingsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\MailDomainSettingsRequestDto;
use OpenAPI\Client\Model\TenantTrustedDomainsType;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new CommonSettingsApi(null, $config);

$body = (new MailDomainSettingsRequestDto())
    ->setType(TenantTrustedDomainsType::NONE)
    ->setDomains(["example.com", "company.com"])
    ->setInviteUsersAsVisitors(false);

$result = $api->saveMailDomainSettings(mail_domain_settings_request_dto: $body);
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

api = DocspaceApiSdk::Settings::CommonSettingsApi.new

body = DocspaceApiSdk::MailDomainSettingsRequestDto.new(
  type: DocspaceApiSdk::TenantTrustedDomainsType::None,
  domains: ['example.com', 'company.com'],
  invite_users_as_visitors: false
)

result = api.save_mail_domain_settings(mail_domain_settings_request_dto: body)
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

let body = MailDomainSettingsRequestDto(
    type: TenantTrustedDomainsType.None,
    domains: ["example.com", "company.com"],
    inviteUsersAsVisitors: false
)

let result = try await SettingsCommonSettingsApi.saveMailDomainSettings(
    mailDomainSettingsRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    CommonSettingsApi,
    Configuration,
    MailDomainSettingsRequestDto,
    TenantTrustedDomainsType,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new CommonSettingsApi(config);

    const body: MailDomainSettingsRequestDto = {
        type: TenantTrustedDomainsType.None,
        domains: ["example.com", "company.com"],
        inviteUsersAsVisitors: false,
    };

    const response = await api.saveMailDomainSettings({
        mailDomainSettingsRequestDto: body,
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
| **200** | Confirmation message that the trusted mail domain settings were saved | [**StringWrapper**](../../models/string-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `type`, `domains` or `inviteUsersAsVisitors`, or the trust type is `Custom` and the domain list is empty or holds an empty or malformed domain | - | - |
| **403** | The caller has no portal-settings right | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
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
