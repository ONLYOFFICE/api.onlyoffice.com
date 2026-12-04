# authenticateMeFromBodyWithCode

> AuthenticationTokenWrapper authenticateMeFromBodyWithCode(code, AuthWithCodeRequestDto)

`POST /api/2.0/authentication/{code}`

Authenticate a user by code

Finishes a two-factor sign-in with a one-time code and returns the authentication token. Call it after `POST api/2.0/authentication` returns `sms` or `tfa`. Send the same credentials again, with the code in `code`. With SMS codes on, the call checks an SMS code. Otherwise it checks an authenticator app code or a backup code. Anyone can call it without signing in. The call changes data. An SMS code or a backup code works only once, so a repeated call returns 401. An app code is accepted again for up to 5 minutes, and each call opens a new session. An accepted SMS code cancels the other codes and activates the phone number. The first accepted app code connects the app and creates backup codes. A new `culture` also becomes the user's language. The answer has `token`, and `sms` or `tfa` shows the checked factor. To get a new SMS code, use `POST api/2.0/authentication/sendsms`. The call returns 401 for a wrong, empty, or expired code. It also returns 401 if the user has no second factor. After too many wrong SMS codes, even a right one returns 401, by default for up to 10 minutes. More app code attempts than the portal's login attempt limit return 401 until one minute passes without attempts. A wrong password or an unknown user also returns 401. The call returns 403 for a disabled user or too many failed password attempts. A rejected key in `confirmData` returns 404. If `confirmData.email` is not an email address, the call returns 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **code** | path | **String** | The two-factor authentication code. Send the same value as the `code` of the request body, which is the one the handler reads. | [required] |
| **AuthWithCodeRequestDto** | body | [**AuthWithCodeRequestDto**](../models/auth-with-code-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/authentication/YOUR_CODE" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/authentication/YOUR_CODE", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Authentication;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new AuthenticationApi(config);

var body = new AuthWithCodeRequestDto();

var result = await api.AuthenticateMeFromBodyWithCodeAsync(code: "YOUR_CODE", authWithCodeRequestDto: body);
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

	body := docspace_api_sdk.NewAuthWithCodeRequestDto()

	result, _, err := client.AuthenticationAPI.
		AuthenticateMeFromBodyWithCode(ctx, "YOUR_CODE").
		AuthWithCodeRequestDto(*body).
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
from docspace_api_sdk.api.authentication.authentication_api import AuthenticationApi
from docspace_api_sdk.models import AuthWithCodeRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AuthenticationApi(api_client)

    body = AuthWithCodeRequestDto()

    result = api.authenticate_me_from_body_with_code(code="YOUR_CODE", auth_with_code_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Authentication.AuthenticationApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        AuthenticationApi api = new AuthenticationApi(apiClient);

        AuthWithCodeRequestDto body = new AuthWithCodeRequestDto();

        AuthenticationTokenWrapper result = api.authenticateMeFromBodyWithCode("YOUR_CODE", body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Authentication.AuthenticationApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AuthWithCodeRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AuthenticationApi::class.java)

    val body = AuthWithCodeRequestDto()

    val response = api.authenticateMeFromBodyWithCode(code = "YOUR_CODE", authWithCodeRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Authentication\AuthenticationApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AuthWithCodeRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AuthenticationApi(null, $config);

$body = new AuthWithCodeRequestDto();

$result = $api->authenticateMeFromBodyWithCode(code: "YOUR_CODE", auth_with_code_request_dto: $body);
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

api = DocspaceApiSdk::Authentication::AuthenticationApi.new

body = DocspaceApiSdk::AuthWithCodeRequestDto.new

result = api.authenticate_me_from_body_with_code('YOUR_CODE', auth_with_code_request_dto: body)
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

let body = AuthWithCodeRequestDto()

let result = try await AuthenticationApi.authenticateMeFromBodyWithCode(
    code: "YOUR_CODE",
    authWithCodeRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AuthWithCodeRequestDto,
    AuthenticationApi,
    Configuration,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AuthenticationApi(config);

    const body: AuthWithCodeRequestDto = {};

    const response = await api.authenticateMeFromBodyWithCode({
        code: "YOUR_CODE",
        authWithCodeRequestDto: body,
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
| **200** | The authentication token to send in the `Authorization` header, together with the second factor that was accepted | [**AuthenticationTokenWrapper**](../models/authentication-token-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body could not be validated, for example `confirmData.email` is not an email address | - | - |
| **401** | The credentials were rejected, or the two-factor code is wrong, empty or expired | - | - |
| **403** | The user is disabled, or too many failed attempts have blocked further sign-ins for these credentials | - | - |
| **404** | No user of this portal matches the credentials in the request body | - | - |
| **429** | The portal rate limiter rejected the call - retry after the interval in the `Retry-After` header | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**AuthenticationTokenWrapper**](../models/authentication-token-wrapper.md)

## Authorization

[Basic](authentication.md#basic), [OAuth2](authentication.md#oauth2) (scopes: read, write), [ApiKeyBearer](authentication.md#apikeybearer), [asc_auth_key](authentication.md#asc_auth_key), [Bearer](authentication.md#bearer), [OpenId](authentication.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
