# tfaValidateAuthCode

> BooleanWrapper tfaValidateAuthCode(TfaValidateRequestDto)

`POST /api/2.0/settings/tfaapp/validate`

Validate the TFA code

Checks a two-factor code for the account of the confirmation link. Then it completes the pending TFA step. Sign the request with the confirmation token of a `TfaActivation` or `TfaAuth` link. The sign-in flow or `GET api/2.0/settings/tfaapp/confirm` issues that link. With an ordinary sign-in token, the call returns 403. It accepts a code from the app or an unused backup code, which it spends. The call changes data and signs the account in. It clears the confirmation cookie, but the key stays valid for one hour by default. A repeat with that key accepts the same app code for 5 minutes. It signs in again and returns `false`. For a `TfaAuth` link, send the repeat without the new session cookie. A repeat with a spent backup code returns 400. On the first activation, it also generates the backup codes. It returns `true` for the first activation, and `false` if an app was already linked. If the authenticator method is off on the portal, the call checks no code and returns `false`. If the code is wrong, the call returns 400. If the account exceeds the portal login attempt limit within a minute, the call returns 403. The call works even when the portal payment is overdue.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **TfaValidateRequestDto** | body | [**TfaValidateRequestDto**](../../models/tfa-validate-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/settings/tfaapp/validate" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "123456"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "code": "123456"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/tfaapp/validate", requestOptions)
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

var api = new TFASettingsApi(config);

var body = new TfaValidateRequestDto(code: "123456");

var result = await api.TfaValidateAuthCodeAsync(tfaValidateRequestDto: body);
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

	body := docspace_api_sdk.NewTfaValidateRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("123456")),
	)

	result, _, err := client.SettingsTFASettingsAPI.
		TfaValidateAuthCode(ctx).
		TfaValidateRequestDto(*body).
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
from docspace_api_sdk.api.settings.tfa_settings_api import TFASettingsApi
from docspace_api_sdk.models import TfaValidateRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = TFASettingsApi(api_client)

    body = TfaValidateRequestDto(code="123456")

    result = api.tfa_validate_auth_code(tfa_validate_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Settings.TFASettingsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        TFASettingsApi api = new TFASettingsApi(apiClient);

        TfaValidateRequestDto body = new TfaValidateRequestDto().code("123456");

        BooleanWrapper result = api.tfaValidateAuthCode(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.TFASettingsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.TfaValidateRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(TFASettingsApi::class.java)

    val body = TfaValidateRequestDto(code = "123456")

    val response = api.tfaValidateAuthCode(tfaValidateRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Settings\TFASettingsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\TfaValidateRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new TFASettingsApi(null, $config);

$body = (new TfaValidateRequestDto())->setCode("123456");

$result = $api->tfaValidateAuthCode(tfa_validate_request_dto: $body);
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

api = DocspaceApiSdk::Settings::TFASettingsApi.new

body = DocspaceApiSdk::TfaValidateRequestDto.new(code: '123456')

result = api.tfa_validate_auth_code(tfa_validate_request_dto: body)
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

let body = TfaValidateRequestDto(code: "123456")

let result = try await SettingsTFASettingsApi.tfaValidateAuthCode(
    tfaValidateRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    TFASettingsApi,
    TfaValidateRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new TFASettingsApi(config);

    const body: TfaValidateRequestDto = { code: "123456" };

    const response = await api.tfaValidateAuthCode({ tfaValidateRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | `true` when the code completed a first activation and backup codes were generated, `false` when an application was already linked | [**BooleanWrapper**](../../models/boolean-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `code`, or the code matches neither the authenticator application nor an unused backup code | - | - |
| **403** | The account the confirmation link was issued for has used up the portal's login attempt limit for TFA codes | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**BooleanWrapper**](../../models/boolean-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
