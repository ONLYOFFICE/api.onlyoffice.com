# saveSsoSettingsV2

> SsoSettingsWrapper saveSsoSettingsV2(SsoSettingsRequestDto)

`POST /api/2.0/settings/ssov2`

Save the SSO settings

Replaces the SAML SSO configuration of the portal with the JSON object in `serializeSettings`. It returns the saved configuration. The object is a full configuration, not a patch. Left-out fields become empty. Start from `GET api/2.0/settings/ssov2` or `GET api/2.0/settings/ssov2/default`. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. If a cloud plan lacks SSO or SSO settings are hidden, the call returns 402. The call changes data, and you can repeat it with the same body. It changes a `usersType` other than room admin (1), DocSpace admin (3), or user (4) to 4. It saves an empty login label as `Single Sign-on` and cuts a longer one to 100 characters. If `enableSso` is false or missing, the call unlinks every SSO account from the identity provider. These accounts become ordinary portal accounts. Turning SSO back on does not link them again. The call returns 400 if `serializeSettings` is empty, the JSON `null`, or not valid JSON. A value of the wrong type also returns 400. It also returns 400 if the JSON lacks `idpSettings` or `fieldMapping`. An empty entity ID, sign-in URL, first name, last name, or email mapping also returns 400. A sign-in or sign-out URL that is not an absolute http or https address also returns 400. Then the call saves nothing. For the values of the SAML fields, use `GET api/2.0/settings/ssov2/constants`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **SsoSettingsRequestDto** | body | [**SsoSettingsRequestDto**](../../models/sso-settings-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/ssov2" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "serializeSettings": "{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "serializeSettings": "{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/ssov2", requestOptions)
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

var api = new SSOApi(config);

var body = new SsoSettingsRequestDto(
    serializeSettings: "{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}");

var result = await api.SaveSsoSettingsV2Async(ssoSettingsRequestDto: body);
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

	body := docspace_api_sdk.NewSsoSettingsRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}")),
	)

	result, _, err := client.SettingsSSOAPI.
		SaveSsoSettingsV2(ctx).
		SsoSettingsRequestDto(*body).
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
from docspace_api_sdk.api.settings.sso_api import SSOApi
from docspace_api_sdk.models import SsoSettingsRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = SSOApi(api_client)

    body = SsoSettingsRequestDto(
        serialize_settings="{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}",
    )

    result = api.save_sso_settings_v2(sso_settings_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.SSOApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        SSOApi api = new SSOApi(apiClient);

        SsoSettingsRequestDto body = new SsoSettingsRequestDto()
                .serializeSettings("{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}");

        SsoSettingsWrapper result = api.saveSsoSettingsV2(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.SSOApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SsoSettingsRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(SSOApi::class.java)

    val body = SsoSettingsRequestDto(
        serializeSettings = "{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}"
    )

    val response = api.saveSsoSettingsV2(ssoSettingsRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\SSOApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\SsoSettingsRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new SSOApi(null, $config);

$body = (new SsoSettingsRequestDto())
    ->setSerializeSettings("{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}");

$result = $api->saveSsoSettingsV2(sso_settings_request_dto: $body);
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

api = DocspaceApiSdk::Settings::SSOApi.new

body = DocspaceApiSdk::SsoSettingsRequestDto.new(
  serialize_settings: '{"enableSso":true,"idpSettings":{"entityId":"https://idp.example.com"}}'
)

result = api.save_sso_settings_v2(sso_settings_request_dto: body)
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

let body = SsoSettingsRequestDto(
    serializeSettings: "{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}"
)

let result = try await SettingsSSOApi.saveSsoSettingsV2(
    ssoSettingsRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    SSOApi,
    SsoSettingsRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new SSOApi(config);

    const body: SsoSettingsRequestDto = {
        serializeSettings: "{\"enableSso\":true,\"idpSettings\":{\"entityId\":\"https://idp.example.com\"}}",
    };

    const response = await api.saveSsoSettingsV2({ ssoSettingsRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The SSO settings as they were stored, with the login label and the user type normalised | [**SsoSettingsWrapper**](../../models/sso-settings-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The serialized settings are empty, not valid JSON, have a value of the wrong type or do not contain an SSO configuration object, the `idpSettings` object is missing or its entity ID is empty, the SSO URL is missing or the SSO or SLO URL is not an absolute HTTP or HTTPS address, or the `fieldMapping` object is missing or its first name, last name or email attribute is empty | - | - |
| **402** | The portal is a cloud one, and its pricing plan has no single sign-on option or the SSO section is not enabled for it | - | - |
| **403** | The caller has no portal-settings right | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**SsoSettingsWrapper**](../../models/sso-settings-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
