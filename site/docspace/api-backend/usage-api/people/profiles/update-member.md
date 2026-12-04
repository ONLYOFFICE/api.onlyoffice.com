# updateMember

> EmployeeFullWrapper updateMember(userId, UpdateMemberRequestDto)

`PUT /api/2.0/people/{userId}`

Update a user

Updates an account. The fields it applies depend on whose account it is. On their own account, a caller can change the names, location, comment, `spam`, contacts, groups, and avatar. The call then ignores `disable` and `isUser`. On another account, the call applies only `disable` and `isUser` and ignores all other fields. Any signed-in user can call it for their own account. For another account, it requires a DocSpace admin, and other callers get 403. Only the portal owner can edit another DocSpace admin, and nobody else can edit the portal owner. The call changes groups only if the caller can edit groups. For an LDAP or SSO account, it keeps the names and location. If the names are not valid, the call returns 400. With `disable` set to true, the account gets the `Terminated` status, and its sessions end. The portal also deletes its file keys of private rooms. If the account owns a private room, the call returns 403 and saves nothing. Deletion with `DELETE api/2.0/people/{userId}` requires this status. With `isUser` set to true, the account becomes a guest, and false makes it a user again. A new guest leaves every private room and loses its file keys and key pair. If the account owns a private room, `isUser` returns 403. To make such an owner a guest, use `POST api/2.0/people/type` with a recipient. If the tariff or quota has no free seat for this, the call returns 402. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The call ignores a request to make the portal owner, a DocSpace admin, or a module admin a guest. If the portal refuses the `files` URL or its server returns an error, the call returns 403. If no account has the ID, the call returns 404. The call changes data. You can repeat it with the same body. It returns the profile after the update. To change the language, use `PUT api/2.0/people/{userId}/culture`. To change the type, use `PUT api/2.0/people/type/{type}`.  Raises the `user.updated` webhook on every call for the caller's own account, even one that changes nothing. Raises the `user.updated` webhook for another account when `disable` is sent or `isUser` changes the type.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **userId** | path | **String** | The user ID. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **UpdateMemberRequestDto** | body | [**UpdateMemberRequestDto**](../../models/update-member-request-dto.md) | The request parameters for updating the user information. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000", requestOptions)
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

var api = new ProfilesApi(config);

var body = new UpdateMemberRequestDto();

var result = await api.UpdateMemberAsync(
    userId: "00000000-0000-0000-0000-000000000000",
    updateMemberRequestDto: body);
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

	body := docspace_api_sdk.NewUpdateMemberRequestDto()

	result, _, err := client.PeopleProfilesAPI.
		UpdateMember(ctx, "00000000-0000-0000-0000-000000000000").
		UpdateMemberRequestDto(*body).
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
from docspace_api_sdk.api.people.profiles_api import ProfilesApi
from docspace_api_sdk.models import UpdateMemberRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ProfilesApi(api_client)

    body = UpdateMemberRequestDto()

    result = api.update_member(
        user_id="00000000-0000-0000-0000-000000000000",
        update_member_request_dto=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.People.ProfilesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        ProfilesApi api = new ProfilesApi(apiClient);

        UpdateMemberRequestDto body = new UpdateMemberRequestDto();

        EmployeeFullWrapper result = api.updateMember("00000000-0000-0000-0000-000000000000", body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.ProfilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.UpdateMemberRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(ProfilesApi::class.java)

    val body = UpdateMemberRequestDto()

    val response = api.updateMember(
        userId = "00000000-0000-0000-0000-000000000000",
        updateMemberRequestDto = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\People\ProfilesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\UpdateMemberRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ProfilesApi(null, $config);

$body = new UpdateMemberRequestDto();

$result = $api->updateMember(
    user_id: "00000000-0000-0000-0000-000000000000",
    update_member_request_dto: $body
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

api = DocspaceApiSdk::People::ProfilesApi.new

body = DocspaceApiSdk::UpdateMemberRequestDto.new

result = api.update_member('00000000-0000-0000-0000-000000000000', body)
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

let body = UpdateMemberRequestDto()

let result = try await PeopleProfilesApi.updateMember(
    userId: "00000000-0000-0000-0000-000000000000",
    updateMemberRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    PeopleProfilesApi,
    UpdateMemberRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PeopleProfilesApi(config);

    const body: UpdateMemberRequestDto = {};

    const response = await api.updateMember({
        userId: "00000000-0000-0000-0000-000000000000",
        updateMemberRequestDto: body,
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
| **200** | The profile as it is after the update | [**EmployeeFullWrapper**](../../models/employee-full-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The first and last name pair is not a valid user name | - | - |
| **402** | The tariff or the user quota does not allow the requested guest or member seat, or the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows | - | - |
| **403** | The account is the portal owner or a system account, the caller may not edit it, only the portal owner may edit a DocSpace admin, or, on the caller's own profile, the `files` URL was refused or the server behind it answered with an error status, or `disable` is true, or `isUser` is true, for the owner of a private room | - | - |
| **404** | No user has the specified ID | - | - |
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
