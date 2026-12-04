# changeUserPassword

> EmployeeFullWrapper changeUserPassword(userId, ChangePasswordRequest)

`PUT /api/2.0/people/{userId}/password`

Change a user password

Sets a new password for an account. This is the last step of a password change or a password recovery. Sign the request with the confirmation token from the emailed link. An expired or used token returns 401. The account must be `Active`. Otherwise the call returns 403. Only the portal owner can set the password of the portal owner. If no account has the ID, the call returns 404. Send `passwordHash`, or a plain `password` that the call checks against the password policy. The call returns 400 if both are missing or the policy rejects the password. The call changes data. A repeated call with the token of a password change link returns 401. With the token of an activation link, a repeat with the same password returns 400. It ends the other sessions of the account and emails it a notice about the change. To get the recovery link, use `POST api/2.0/people/password`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **userId** | path | **UUID** (uuid) | The ID of the account whose password is set, taken from the route. It has to match the account the confirmation token was issued for, and the account has to be active. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **ChangePasswordRequest** | body | [**ChangePasswordRequest**](../../models/change-password-request.md) | The new password, sent either in plain text or already hashed. Exactly one of the two fields is needed. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/password" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/password", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.People;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new PasswordApi(config);

var body = new ChangePasswordRequest();

var result = await api.ChangeUserPasswordAsync(
    userId: Guid.Parse("00000000-0000-0000-0000-000000000000"),
    changePasswordRequest: body);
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

	body := docspace_api_sdk.NewChangePasswordRequest()

	result, _, err := client.PeoplePasswordAPI.
		ChangeUserPassword(ctx, "00000000-0000-0000-0000-000000000000").
		ChangePasswordRequest(*body).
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
from docspace_api_sdk.api.people.password_api import PasswordApi
from docspace_api_sdk.models import ChangePasswordRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PasswordApi(api_client)

    body = ChangePasswordRequest()

    result = api.change_user_password(
        user_id=UUID("00000000-0000-0000-0000-000000000000"),
        change_password_request=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.People.PasswordApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        PasswordApi api = new PasswordApi(apiClient);

        ChangePasswordRequest body = new ChangePasswordRequest();

        EmployeeFullWrapper result = api.changeUserPassword(
                UUID.fromString("00000000-0000-0000-0000-000000000000"), // userId
                body // changePasswordRequest
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.PasswordApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.ChangePasswordRequest

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PasswordApi::class.java)

    val body = ChangePasswordRequest()

    val response = api.changeUserPassword(
        userId = UUID.fromString("00000000-0000-0000-0000-000000000000"),
        changePasswordRequest = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\People\PasswordApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\ChangePasswordRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PasswordApi(null, $config);

$body = new ChangePasswordRequest();

$result = $api->changeUserPassword(
    user_id: "00000000-0000-0000-0000-000000000000",
    change_password_request: $body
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

api = DocspaceApiSdk::People::PasswordApi.new

body = DocspaceApiSdk::ChangePasswordRequest.new

result = api.change_user_password('00000000-0000-0000-0000-000000000000', body)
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

let body = ChangePasswordRequest()

let result = try await PeoplePasswordApi.changeUserPassword(
    userId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!,
    changePasswordRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    ChangePasswordRequest,
    Configuration,
    PasswordApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PasswordApi(config);

    const body: ChangePasswordRequest = {};

    const response = await api.changeUserPassword({
        userId: "00000000-0000-0000-0000-000000000000",
        changePasswordRequest: body,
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
| **200** | The profile whose password was changed | [**EmployeeFullWrapper**](../../models/employee-full-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The user ID is empty, no password was sent, or the password does not meet the portal policy | - | - |
| **403** | The account is not active, or only its owner may change this password | - | - |
| **404** | No account has the specified ID | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**EmployeeFullWrapper**](../../models/employee-full-wrapper.md)

## Authorization

[Basic](../people.md#basic), [OAuth2](../people.md#oauth2) (scopes: read, write), [ApiKeyBearer](../people.md#apikeybearer), [asc_auth_key](../people.md#asc_auth_key), [Bearer](../people.md#bearer), [OpenId](../people.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
