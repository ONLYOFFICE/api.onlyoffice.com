# completeWizard

> WizardSettingsWrapper completeWizard(WizardRequestDto)

`PUT /api/2.0/settings/wizard/complete`

Complete the Wizard settings

Completes the first setup of the portal. It sets the email and password of the portal owner, the language, and the time zone. It also applies the license if the installation needs one. An Enterprise installation may have no license file while its editing service runs a trial. Then the call puts the portal's trial in force instead. That trial ends by the day the editing service's trial ends. The license then counts as accepted. If the portal's own trial already ended, a license file is still required. A license file activated later replaces the trial. If the editing service does not answer at that moment, the portal keeps its own trial and its end. Then a license file is still required if that trial is not in force or already ended. It is also required if the editing service last said it has no trial, or that its trial ended. Without a required file, the call fails and does not complete the wizard. Sign the request with the confirmation token of the setup wizard, whose account also needs the EditPortalSettings permission. Other callers get 403. Take the token from `wizardToken` of `GET api/2.0/settings` before setup is complete. The call changes data. Do not repeat it. If the email changes, the owner must confirm the new address. It returns the wizard settings with `completed` set. The call returns 400 if `email` or `passwordHash` is missing, the email is malformed, or the license starts later.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **WizardRequestDto** | body | [**WizardRequestDto**](../../models/wizard-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/settings/wizard/complete" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "passwordHash": "2DYmIoA/aYKEksFocEf6uw=="
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "email": "user@example.com",
  "passwordHash": "2DYmIoA/aYKEksFocEf6uw=="
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/settings/wizard/complete", requestOptions)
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

var body = new WizardRequestDto(
    email: "user@example.com",
    passwordHash: "2DYmIoA/aYKEksFocEf6uw==");

var result = await api.CompleteWizardAsync(wizardRequestDto: body);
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

	body := docspace_api_sdk.NewWizardRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("user@example.com")),
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("2DYmIoA/aYKEksFocEf6uw==")),
	)

	result, _, err := client.SettingsCommonSettingsAPI.
		CompleteWizard(ctx).
		WizardRequestDto(*body).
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
from docspace_api_sdk.models import WizardRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = CommonSettingsApi(api_client)

    body = WizardRequestDto(
        email="user@example.com",
        password_hash="2DYmIoA/aYKEksFocEf6uw==",
    )

    result = api.complete_wizard(wizard_request_dto=body)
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

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        CommonSettingsApi api = new CommonSettingsApi(apiClient);

        WizardRequestDto body = new WizardRequestDto()
                .email("user@example.com")
                .passwordHash("2DYmIoA/aYKEksFocEf6uw==");

        WizardSettingsWrapper result = api.completeWizard(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Settings.CommonSettingsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.WizardRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(CommonSettingsApi::class.java)

    val body = WizardRequestDto(
        email = "user@example.com",
        passwordHash = "2DYmIoA/aYKEksFocEf6uw=="
    )

    val response = api.completeWizard(wizardRequestDto = body)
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
use OpenAPI\Client\Model\WizardRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new CommonSettingsApi(null, $config);

$body = (new WizardRequestDto())
    ->setEmail("user@example.com")
    ->setPasswordHash("2DYmIoA/aYKEksFocEf6uw==");

$result = $api->completeWizard(wizard_request_dto: $body);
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

body = DocspaceApiSdk::WizardRequestDto.new(
  email: 'user@example.com',
  password_hash: '2DYmIoA/aYKEksFocEf6uw=='
)

result = api.complete_wizard(wizard_request_dto: body)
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

let body = WizardRequestDto(
    email: "user@example.com",
    passwordHash: "2DYmIoA/aYKEksFocEf6uw=="
)

let result = try await SettingsCommonSettingsApi.completeWizard(
    wizardRequestDto: body,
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
    WizardRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new CommonSettingsApi(config);

    const body: WizardRequestDto = {
        email: "user@example.com",
        passwordHash: "2DYmIoA/aYKEksFocEf6uw==",
    };

    const response = await api.completeWizard({ wizardRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Resulting wizard settings, including the completed flag | [**WizardSettingsWrapper**](../../models/wizard-settings-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `email` or `passwordHash`, the email address is empty or malformed, or the license's start date is in the future | - | - |
| **403** | The account the confirmation link was issued for has no portal-settings right | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**WizardSettingsWrapper**](../../models/wizard-settings-wrapper.md)

## Authorization

[Basic](../settings.md#basic), [OAuth2](../settings.md#oauth2) (scopes: read, write), [ApiKeyBearer](../settings.md#apikeybearer), [asc_auth_key](../settings.md#asc_auth_key), [Bearer](../settings.md#bearer), [OpenId](../settings.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
